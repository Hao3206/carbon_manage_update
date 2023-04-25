export const saveUserInfo = (v) => {
	localStorage.setItem('USER_INFO', JSON.stringify(v))
}

export const getUserInfo = () => {
	let v = localStorage.getItem('USER_INFO')
	if (v) {
		return JSON.parse(localStorage.getItem('USER_INFO'))
	} else {
		return {}
	}
}
