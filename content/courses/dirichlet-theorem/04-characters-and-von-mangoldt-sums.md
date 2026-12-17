---
title: 지표와 폰 망골트 함수의 합
summary: 곱이 x 이하인 자연수의 쌍 위의 복소수 합을 곱, 첫째 성분, 둘째 성분으로 묶은 세 반복 합으로 쓰고, √x 의 바닥에서 두 조각으로 겹침 없이 나누는 쌍곡선 나누기와 로그의 합의 어림을 증명한다. 지표를 곱한 뫼비우스 함수의 합과 L(1, χ) 의 곱이 1 에 가깝다는 것, 지표를 곱한 폰 망골트 함수를 뫼비우스 함수와 로그로 나타내는 항등식, 주 지표의 폰 망골트 합이 ln x 와 상수만큼만 다르다는 것을 보인다. 주 지표가 아닌 지표의 폰 망골트 합 S_χ(x) 는 L(1, χ) ≠ 0 이면 유계이고, L(1, χ) = 0 이면 −ln x 에서 φ(q) 이내에 있다.
concepts:
  - rearranging-sums-over-hyperbola-region
  - twisted-mobius-sum
  - twisted-von-mangoldt-identity
  - von-mangoldt-sum-for-principal-character
  - von-mangoldt-sum-when-l-value-is-nonzero
  - von-mangoldt-sum-when-l-value-is-zero
  - twisted-sums-examples
---

이 단원은 해석적 정수론 입문 강의의 약수의 쌍과 곱이 $x$ 이하인 쌍의 집합 $H(x)$, 뫼비우스 함수와 폰 망골트 함수, 체비쇼프 항등식과 2단원의 디리클레 지표, 3단원의 부분합 $T_\chi$, $U_\chi$와 $L(1, \chi)$, $J_\chi$를 씁니다.

[[rearranging-sums-over-hyperbola-region|곱이 x 이하인 쌍 위의 복소수 합]]은 약수의 쌍 항목의 합의 순서 바꾸기를 복소수 값의 합으로 옮깁니다. $H(x)$ 위의 합은 곱 $ab$가 같은 쌍끼리 묶어도, 첫째 성분으로 묶어도, 둘째 성분으로 묶어도 같습니다. 곱으로 묶은 꼴의 안쪽은 약수 위의 합이므로, 약수 위의 합을 $n \le x$에서 더한 것을 첫째 성분 $a$마다 둘째 성분을 $x/a$ 이하에서 더하는 두 겹의 합으로 바꿀 수 있습니다. $x \ge 1$이면 $K = \lfloor \sqrt{x} \rfloor$에서 쌍을 첫째 성분이 $K$ 이하인 것과 $K$보다 큰 것으로 나누고, 뒤의 것은 둘째 성분이 $K$ 이하이므로 가로줄 $K$개로 묶습니다. 두 성분이 같은 쌍은 늘 첫째 조각에 듭니다. 끝으로 $\ln(x/d)$를 $d = 1$부터 $\lfloor x \rfloor$까지 더한 것이 $x - 1$ 이하라는 것을 계승의 로그의 어림으로 보입니다.

[[twisted-mobius-sum|지표를 곱한 뫼비우스 합]]은 $x$까지의 $\mu(d)\chi(d)/d$의 합을 $M_\chi(x)$로 씁니다. 뫼비우스 함수의 약수 위의 합이 $n = 1$에서만 $1$이므로, $\mu(d)\chi(d)/d$와 $x/d$까지의 부분합 $T_\chi(x/d)$의 곱을 $d \le x$에서 더하면 정확히 $1$입니다. 주 지표가 아니면 $T_\chi(x/d)$를 $L(1, \chi)$로 바꾼 차가 $\varphi(q)$ 이하이므로 $L(1, \chi) M_\chi(x)$는 $1$에서 $\varphi(q)$ 이내에 있고, $L(1, \chi) \ne 0$이면 $M_\chi(x)$가 유계입니다.

[[twisted-von-mangoldt-identity|지표를 곱한 폰 망골트 항등식]]은 폰 망골트 함수를 뫼비우스 함수와 로그의 디리클레 곱으로 쓴 식에 디리클레 지표 $\chi$를 곱합니다. $\chi$는 곱을 곱으로 보내므로 $\chi(n)\Lambda(n)$은 약수 $d$에 대한 $\mu(d)\chi(d) \cdot \chi(n/d)\ln(n/d)$의 합이 되고, 이것을 $n \le x$에서 $n$으로 나누어 더한 뒤 첫째 성분으로 묶으면 바깥에는 $\mu(d)\chi(d)/d$, 안쪽에는 $x/d$까지의 $\chi(m)\ln m/m$의 부분합이 남습니다. 로그를 $\ln(x/d)$로 바꾼 쌍둥이 식에서는 $n = 1$의 항 $\ln x$가 하나 더 붙고, 안쪽은 $\chi(m)/m$의 부분합이 됩니다.

[[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]은 $x$까지의 $\chi(n)\Lambda(n)/n$의 합을 $S_\chi(x)$로 쓰고, 지표를 곱하지 않은 $\Lambda(n)/n$의 합이 $\ln x$와 $-2$ 이상 $2 + \ln 4$ 이하만큼 다르다는 것을 체비쇼프 항등식과 계승의 로그의 어림으로 보입니다. 주 지표는 $q$와 서로소가 아닌 $n$에서 $0$이므로 $S_{\chi_0}(x)$는 그 합에서 $q$의 소인수의 거듭제곱의 항을 뺀 것이고, 뺀 항의 합은 $\ln q$ 이하입니다.

[[von-mangoldt-sum-when-l-value-is-nonzero|L(1, χ) ≠ 0 일 때의 폰 망골트 합]]은 지표를 곱한 폰 망골트 항등식으로 $S_\chi(x)$를 $\mu(d)\chi(d)/d$와 $U_\chi(x/d)$의 곱의 합으로 쓰고, $U_\chi(x/d)$를 그 극한 $J_\chi$로 바꿉니다. 바꾼 차는 $4\varphi(q)$보다 작고 주된 부분은 $J_\chi M_\chi(x)$이므로, $L(1, \chi) \ne 0$이면 $S_\chi(x)$는 $x$와 상관없는 상수로 눌립니다.

[[von-mangoldt-sum-when-l-value-is-zero|L(1, χ) = 0 일 때의 폰 망골트 합]]은 로그를 $\ln(x/d)$로 바꾼 항등식으로 $S_\chi(x) + \ln x$를 부분합 $T_\chi(x/d)$로 쓰고, 그것을 $L(1, \chi)$로 바꿉니다. 그래서 $L(1, \chi) = 0$이면 $|S_\chi(x) + \ln x|$가 $\varphi(q)$보다 작아, $S_\chi(x)$는 주 지표의 $S_{\chi_0}(x)$와 반대로 $-\ln x$를 따라 내려갑니다. 이 가정을 만족하는 지표가 실제로는 없다는 것은 6단원에서 밝혀집니다.

[[twisted-sums-examples|지표를 곱한 합의 예]]는 법 $4$의 지표에서 이 단원의 합들을 작은 $x$에서 분수와 로그로 계산하고, 주 지표와 주 지표가 아닌 지표의 $S$를 더하고 빼서 법 $4$로 $1$인 항과 $3$인 항을 골라냅니다. 법 $5$에서 실수값이 아닌 지표의 $S_\chi(10)$이 실수가 아닌 복소수라는 것도 봅니다.
