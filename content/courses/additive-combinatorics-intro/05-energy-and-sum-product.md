---
title: 에너지와 합곱 현상
summary: 합이 겹치는 횟수를 재는 덧셈 에너지를 정의하고, 에너지가 큰 집합 안에서 덧셈집합이 작은 큰 부분집합을 찾는 발로그–세메레디–가워스 정리를 증명한다. 곱셈 에너지에 대한 솔리모시의 어림으로 실수의 합곱 정리를 얻는다.
concepts: [additive-energy, energy-and-sumset-size, paths-of-length-two-in-dense-graphs, paths-of-length-three-in-dense-graphs, balog-szemeredi-gowers-theorem, solymosi-multiplicative-energy, sum-product-theorem, energy-examples]
---

$\{1, 2, \dots, 100\}$에 아무렇게나 고른 큰 수 $100$개를 섞었다고 합시다. 덧셈집합은 대개 매우 커지지만, 집합의 절반은 여전히 잘 정돈되어 있습니다. 덧셈집합의 크기만 보아서는 이 절반을 알아볼 수 없습니다. 이 단원은 합이 몇 개인지 대신 합이 얼마나 자주 겹치는지를 셉니다. $a + b = a' + b'$인 네 원소의 묶음의 개수를 [[additive-energy|덧셈 에너지]]라 합니다.

코시–슈바르츠 부등식을 쓰면 [[energy-and-sumset-size|덧셈집합이 작을 때 에너지가 크다]]는 것이 곧 나옵니다. 거꾸로는 성립하지 않습니다. 위의 섞은 집합처럼 에너지와 덧셈집합이 함께 큰 집합이 있기 때문입니다. 그래도 에너지가 크면 정돈된 큰 조각은 반드시 있습니다. 이것이 [[balog-szemeredi-gowers-theorem|발로그–세메레디–가워스 정리]]입니다. 증명은 자주 나오는 합으로 두 집합 사이에 관계를 그리고, 그 관계를 따라 걷는 방법의 수를 셉니다. 필요한 것은 유한집합 사이의 관계에 관한 두 보조정리입니다. [[paths-of-length-two-in-dense-graphs|첫째]]는 거의 모든 두 원소가 공통 이웃을 많이 갖는 큰 부분집합을 주고, [[paths-of-length-three-in-dense-graphs|둘째]]는 걸음을 하나 늘려 "거의"를 없앱니다. 마지막에 앞 단원의 [[ruzsa-triangle-inequality|루자 삼각부등식]]과 [[plunnecke-ruzsa-inequality|플뤼네케–루자 부등식]]으로 두 집합의 합에 대한 어림을 한 집합의 합과 차로 옮깁니다.

뒤의 절반은 더하기와 곱하기를 함께 봅니다. 등차수열은 더하기에, 등비수열은 곱하기에 정돈되어 있습니다. 두 연산에 함께 정돈된 실수의 유한집합은 없을까요? [[solymosi-multiplicative-energy|솔리모시의 곱셈 에너지 어림]]은 곱셈 에너지가 덧셈집합의 크기의 제곱에 로그 크기의 수를 곱한 것을 넘지 않는다고 말합니다. 평면에서 원점을 지나는 이웃한 직선 위의 점들을 더하면 그 합이 두 직선 사이에 놓인다는 그림이 증명의 핵심입니다. 이것을 에너지와 크기의 관계와 이으면 [[sum-product-theorem|실수의 합곱 정리]]가 나옵니다. $n$개의 실수에서는 합의 개수나 곱의 개수 가운데 하나가 $n^{4/3}$에 가까운 크기 이상입니다.

끝의 [[energy-examples|에너지의 예]]에서는 등차수열, $2$의 거듭제곱, $0$과 $1$로 된 벡터의 집합에서 두 에너지를 계산합니다. 정리의 부등식에 실제 값을 넣어 보면 어느 어림이 느슨한지 볼 수 있습니다.
