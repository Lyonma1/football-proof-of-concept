<script>
    let { data } = $props();
    console.log(data);
</script>

<h2>Player Details</h2>
<p>First Name: {data.first_name} {data.last_name}</p>
<p>Email: {data.email}</p>
<p>Gender: {data.gender}</p>
<p>Injured: {data.injured ? 'Yes' : 'No'}</p>
<p>Date of Birth {data.date_of_birth}</p>

<style>
    
</style>