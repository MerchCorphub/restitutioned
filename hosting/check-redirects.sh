#!/bin/sh
# Run after DNS, certificates and redirects are switched on. Read-only checks.
want='https://restitutioned.com/attorney-cle?source=church'
fail=0
for u in http://restitutioned.com http://www.restitutioned.com https://www.restitutioned.com \
         http://restitutioneducation.com https://restitutioneducation.com \
         http://www.restitutioneducation.com https://www.restitutioneducation.com; do
  got=$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "$u/attorney-cle?source=church")
  if [ "$got" = "301 $want" ]; then echo "PASS $u"; else echo "FAIL $u gave: $got"; fail=1; fi
done
got=$(curl -s -o /dev/null -w '%{http_code}' "$want")
if [ "$got" = 200 ]; then echo "PASS primary page answers 200"; else echo "FAIL primary page gave: $got"; fail=1; fi
exit $fail
