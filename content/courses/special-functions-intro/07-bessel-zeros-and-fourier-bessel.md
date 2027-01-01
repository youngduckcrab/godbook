---
title: 베셀 함수의 영점과 푸리에–베셀 전개
summary: "스투름 비교 정리로 베셀 함수의 양의 영점이 어떻게 놓이는지를 밝히고, 이웃한 차수의 영점이 엇갈린다는 것을 보인다. 영점으로 만든 함수들이 직교하고 빠진 것이 없다는 것을 콤팩트 작용소의 스펙트럼 정리로 증명한 뒤, 원판 위의 라플라시안의 고윳값과 둥근 막의 진동에 쓴다."
concepts:
  - sturm-comparison-theorem
  - zeros-of-bessel-functions
  - interlacing-of-bessel-zeros
  - orthogonality-of-bessel-functions
  - green-kernel-of-the-bessel-operator
  - fourier-bessel-expansion
  - laplacian-eigenvalues-on-a-disc
  - vibrating-circular-membrane
---

미분방정식의 해를 식으로 쓸 수 없어도 해가 언제 $0$이 되는지는 알 수 있는 때가 많습니다. 이 단원은 상미분방정식 강의의 [[linear-equation-of-order-n|n계 선형 방정식]]과 [[wronskian|론스키안]]을 읽었다고 가정하고, 영점을 견주는 정리에서 시작해 둥근 북의 떨림에서 끝납니다.

[[sturm-comparison-theorem|스투름 비교 정리]]는 $u'' + P(t)u = 0$과 $v'' + Q(t)v = 0$을 나란히 놓습니다. $P \le Q$이면 $u$의 이웃한 두 영점 사이에서 $v$가 반드시 $0$을 지나거나, 두 방정식이 거기서 같고 $v$가 $u$의 상수배입니다. 증명에 쓰는 것은 $u'v - uv'$의 도함수가 $(Q - P)uv$라는 계산 하나입니다. 한쪽을 $\sin(mt)$로 잡으면 영점의 간격을 $\pi/m$과 견줄 수 있습니다. 항목의 마지막 번호는 계수가 구간의 왼쪽 끝에서 정해지지 않아도 되는 꼴입니다. 이때는 왼쪽 끝에서 해가 $0$이라는 조건 대신 $u'v - uv'$이 $0$으로 수렴한다는 조건을 씁니다.

[[zeros-of-bessel-functions|베셀 함수의 영점]]에서는 $\sqrt{x}\operatorname{J}_\nu(x)$의 방정식에 이 정리를 씁니다. 계수가 $1$에 가까워지므로 영점은 끝없이 나오고 간격은 $\pi$에 가까워집니다. 영점을 작은 것부터 늘어놓아 $j_{\nu,1}, j_{\nu,2}, \dots$라는 이름을 붙이고, 뒤에서 쓸 몇 개는 소수 둘째 자리까지 가둡니다. [[interlacing-of-bessel-zeros|베셀 함수의 영점의 엇갈림]]은 비교 정리 대신 롤의 정리를 씁니다. 거듭제곱을 곱해 미분하면 한쪽의 도함수에 다른 쪽이 나오기 때문입니다.

다음 세 항목은 영점으로 만든 직교 전개입니다. [[orthogonality-of-bessel-functions|베셀 함수의 직교성]]은 방정식 두 개를 엇갈려 곱해 얻는 계산이고, 어려운 것은 이 함수들만으로 충분하다는 쪽입니다. [[green-kernel-of-the-bessel-operator|베셀 작용소의 그린 핵]]은 미분 연산자를 뒤집어 연속인 핵의 적분 작용소로 바꿉니다. 그 고유벡터가 영점으로 만든 함수의 전부라는 것을 알면 [[fourier-bessel-expansion|푸리에–베셀 전개]]의 완비성은 [[spectral-theorem-for-compact-self-adjoint-operators|콤팩트 자기수반작용소의 스펙트럼 정리]]에서 나옵니다. 덤으로 영점의 거듭제곱의 역수를 더한 값도 얻습니다. 차수가 $\frac{1}{2}$이면 그것이 $\zeta(2)$, $\zeta(4)$, $\zeta(6)$입니다.

마지막 두 항목은 원판입니다. [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]은 원판 위의 함수를 각으로는 푸리에 전개, 반지름으로는 푸리에–베셀 전개로 나누어 모든 고유함수를 찾습니다. [[vibrating-circular-membrane|원형 막의 진동]]은 그 고유함수에 시간의 진동을 곱한 것이 둥근 막의 떨림이라는 것, 처음 모습이 그 뒤를 정한다는 것, 가장 낮은 진동수에 대한 낮은 진동수 셋의 비가 정수가 아니라는 것을 보입니다.

차수의 범위는 항목마다 다릅니다. 영점은 모든 실수 차수에서, 직교는 차수가 $-1$보다 클 때, 그린 핵과 푸리에–베셀 전개는 차수가 $0$ 이상일 때의 것입니다. 원판에 필요한 것은 차수가 $0$ 이상인 정수일 때입니다.
