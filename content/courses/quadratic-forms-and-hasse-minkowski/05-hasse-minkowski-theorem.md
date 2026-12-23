---
title: 하세–민코프스키 정리
summary: 유리수 위의 이차형식이 유리수에서 등방인 것은 정확히 실수와 모든 소수의 p진수에서 등방일 때라는 정리를 증명한다. 네 변수는 디리클레 정리와 힐베르트 기호의 곱 공식으로, 다섯 변수부터는 근사 정리와 귀납으로 얻는다. 나타내는 유리수의 판정과 마이어의 정리를 이끌어 내고 구체적인 방정식을 끝까지 판정한다.
concepts:
  - locally-isotropic-everywhere
  - prime-with-prescribed-local-classes
  - hasse-minkowski-for-four-variables
  - rational-values-near-local-values
  - hasse-minkowski-for-five-or-more-variables
  - hasse-minkowski-theorem
  - meyer-theorem
  - hasse-minkowski-examples
---

$x^2 + y^2 = 3z^2 + 7w^2$에 모두 $0$은 아닌 유리수해가 있을까요? 유리수해가 있으면 실수해도 있고 모든 $\mathbb{Q}_p$에서도 해가 있습니다. 이 단원은 그 거꾸로를 증명합니다. 실수와 모든 $p$진수에서 저마다 해가 있으면, 서로 상관없어 보이는 그 해들로부터 유리수해가 있다는 결론이 나옵니다.

[[locally-isotropic-everywhere|모든 곳에서 국소 등방인 이차형식]]은 가정을 정확한 말로 적습니다. 여기서 "모든 곳"은 실수와 모든 $\mathbb{Q}_p$입니다. 변수가 셋 이하이면 앞에서 배운 것으로 정리가 이미 증명된다는 것도 이 항목에 있습니다. 변수가 셋 이상이면 살필 소수가 유한 개라는 마지막 번호는 뒤의 모든 증명과 계산에 쓰입니다.

네 변수가 가장 어렵습니다. 식을 두 변수씩 나누어 양쪽이 함께 나타내는 유리수를 찾아야 하는데, 그 유리수는 소수마다 다른 조건을 받습니다. [[prime-with-prescribed-local-classes|유한 개의 소수에서 종류를 정한 정수]]는 유한 개의 소수에서 조건을 모두 맞춘 정수를 만듭니다. $p$진수를 정확히 맞출 필요는 없고 제곱을 곱한 만큼 달라도 되며, 이것을 같은 종류라 합니다. [[dirichlet-theorem-on-primes-in-arithmetic-progressions|디리클레 정리]] 덕분에 새로 끼어드는 소수는 $\ell$ 하나뿐입니다. [[hasse-minkowski-for-four-variables|네 변수의 하세–민코프스키 정리]]에서는 그 하나 남은 곳을 힐베르트 기호의 곱 공식이 해결합니다. 예시에 $x^2 + y^2 = 3z^2 + 7w^2$을 증명의 차례대로 푼 계산이 있으니, 증명을 읽다가 막히면 그 계산과 나란히 놓고 보세요.

다섯 변수부터는 방법이 다릅니다. 처음 두 변수를 유리수로 고정해 변수를 하나 줄입니다. 알맞게 고정하려면 그 두 변수의 값이 유한 개의 소수에서 정한 종류여야 하고, [[rational-values-near-local-values|국소에서 나타내는 값 가까이의 유리수 값]]이 그것을 [[simultaneous-approximation-in-the-rationals|ℚ 의 동시 근사 정리]]로 해냅니다. [[hasse-minkowski-for-five-or-more-variables|다섯 변수 이상의 하세–민코프스키 정리]]의 귀납이 왜 네 변수에서 시작해야 하는지, 곧 남는 변수가 셋 이상이라는 것이 어디에 쓰이는지 확인해 보세요.

[[hasse-minkowski-theorem|하세–민코프스키 정리]]는 모든 경우를 하나로 모읍니다. 퇴화하는 이차형식도 포함하고, 유리수 하나를 나타내는지를 같은 방법으로 판정하는 꼴도 함께 있습니다. 세 변수에서는 한 곳의 조건을 빼도 되지만 네 변수의 $\mathsf{q}[1, 1, 1, -7]$은 $\mathbb{Q}_2$ 한 곳에서만 막힙니다. 두 경우를 견주어 보면 곱 공식이 하는 일이 분명해집니다. [[meyer-theorem|마이어의 정리]]는 변수가 다섯 이상이면 부호만 보면 된다는 따름정리입니다.

[[hasse-minkowski-examples|하세–민코프스키 정리로 판정하는 이차방정식]]에서는 방정식 몇 개를 끝까지 판정합니다. 읽기 전에 $x^2 + y^2 = 7z^2 + 14w^2$이 어느 곳에서 막히는지 먼저 찾아보세요. 네 계수의 곱이 제곱이 되는 곳만 힐베르트 기호를 계산하면 됩니다.
