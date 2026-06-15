import React from 'react'
import './InfoBoard.scss'

function InfoBoard () {

	return (
		<div id="InfoBoard">
			<div className="tutorial">
				<div className="top">
					<div className="indication">
						<span>how to play the game</span>
					</div>
					<div className="image">
						<div className="sprite"></div>
					</div>
				</div>
				<div className="btm">
					<p className="steps">
						<span className="step">allow camera access when prompted</span>
						<span className="step">stand in front of your camera so your body is visible</span>
						<span className="step">use body poses — top / bottom / left / right — to control the snake</span>
					</p>
				</div>
			</div>
		</div>
	)
}

export default InfoBoard