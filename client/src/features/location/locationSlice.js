import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';


export const getLocation = createAsyncThunk('location/get', async (_, { rejectWithValue }) => {
if (!('geolocation' in navigator)) return rejectWithValue('Geolocation not supported');
return await new Promise((resolve, reject) => {
navigator.geolocation.getCurrentPosition(
(pos) => resolve({
lat: pos.coords.latitude,
lng: pos.coords.longitude,
timestamp: pos.timestamp
}),
(err) => reject(err),
{ enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
);
});
});


const slice = createSlice({
name: 'location',
initialState: { coords: null, status: 'idle', error: null },
reducers: {},
extraReducers: (b) => {
b.addCase(getLocation.pending, (s) => { s.status = 'loading'; })
.addCase(getLocation.fulfilled, (s, a) => { s.status = 'succeeded'; s.coords = a.payload; })
.addCase(getLocation.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; });
}
});


export default slice.reducer;