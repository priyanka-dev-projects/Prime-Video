import Popup from 'reactjs-popup'
import ReactPlayer from 'react-player'
import {IoMdClose} from 'react-icons/io'
import './index.css'

const MovieItem = props => {
  const {movieDetails} = props
  const {thumbnailUrl, videoUrl} = movieDetails

  return (
    <Popup
      modal
      trigger={
        <button type="button" className="thumbnail-button">
          <img src={thumbnailUrl} alt="thumbnail" className="thumbnail" />
        </button>
      }
      className="popup-content"
    >
      {close => (
        <div className="popup-container">
          <button
            type="button"
            className="close-button"
            data-testid="closeButton"
            onClick={close}
          >
            <IoMdClose size={20} />
          </button>

          <ReactPlayer url={videoUrl} controls width="100%" height="360px" />
        </div>
      )}
    </Popup>
  )
}

export default MovieItem
