import React, { useContext, useState, useEffect } from 'react'
import { StoreContext } from '../../context/StoreContext'
import './GameBoard.scss'

import SnakeCanvas from '../SnakeCanvas'
import loadVideo from '../../utilities/camera'
import staticStore from '../../context/staticStore'
import { isInFrame } from '../../utilities/snake'

// Maps pose class names from the model to the numeric direction codes used by actions
const CLASS_TO_KEY = {
	top: 0,
	right: 1,
	bottom: 2,
	left: 3,
}

function GameBoard () {
	const { actions } = useContext(StoreContext)

	const tmPose = window.tmPose
	const [userWebCam, setUserWebCam] = useState(null)
	const [model, setModel] = useState(null)

	async function loadModel() {
		const modelURL = staticStore.model.url + 'model.json'
		const metadataURL = staticStore.model.url + 'metadata.json'
		const loadedModel = await tmPose.load(modelURL, metadataURL)
		setModel(loadedModel)
	}

	async function predictVideo(video) {
		if (model) {
			const { posenetOutput } = await model.estimatePose(video)
			const predictions = await model.predict(posenetOutput)

			// Pick the class with the highest probability
			const top = predictions.reduce((max, p) => p.probability > max.probability ? p : max, predictions[0])
			const predictType = CLASS_TO_KEY[top.className]

			if (isInFrame) actions.updateSnakePosition({ predictType })

			predictVideo(video)
		}
	}

	// load the model (only once as component is mounted)
	useEffect(() => {
		loadModel()
	}, [])

	// load the video (only once as component is mounted)
	useEffect(() => {
		try {
			const video = loadVideo(document.getElementById('userWebCam'))
			video.then((resolvedVideo) => {
				setUserWebCam(resolvedVideo)
			})
		} catch (err) {
			throw err
		}
	}, [])

	// make prediction (as userWebCam and model is set)
	useEffect(() => {
		if (userWebCam) {
			predictVideo(userWebCam)
		}
	}, [userWebCam, model])

	return (
		<div id="GameBoard">
			<div className="info-bar">
				<h1 className="game-title">Teachable Snake</h1>
				<video id="userWebCam"></video>
			</div>
			<div className="main-canvas">
				<SnakeCanvas/>
			</div>
			<div className="btm-bar">
				<ul className="infos">
					<li className="info">Created by <a href="https://www.vinceshao.com/">Vince MingPu Shao</a></li>
					<li className="info">Powered by <a href="https://teachablemachine.withgoogle.com/">Google's Teachable Machine</a></li>
					<li className="info">Source code on <a href="https://github.com/vince19972/TeachableSnake">GitHub</a></li>
				</ul>
			</div>
		</div>
	)
}

export default GameBoard