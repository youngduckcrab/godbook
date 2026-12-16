---
title: 원분체와 갈루아 군
summary: 유리수에 1 의 원시 n제곱근을 붙인 n번째 원분체를 정의하고, 그것이 Xⁿ − 1 과 원분다항식의 분해체이며 차수가 φ(n) 임을 본다. 자기동형마다 지수의 동치류를 대응시켜 원분체의 갈루아 군이 법 n 의 단원군 U(n) 과 동형임을 증명하고, 갈루아 이론의 기본정리로 중간체를 U(n) 의 부분군으로 센다. n 이 소수이면 중간체는 p − 1 의 약수마다 하나씩이고, 작은 n 에서 중간체를 모두 구한다.
concepts:
  - cyclotomic-field
  - automorphisms-of-cyclotomic-field-into-units
  - galois-group-of-cyclotomic-field
  - subfields-of-cyclotomic-field-of-prime-order
  - cyclotomic-field-examples
---

이 단원은 이 강의 5단원(원분다항식과 그 기약성)을 먼저 읽는다고 가정합니다. 그 밖에 다항식환과 체 강의의 5단원(최소다항식, 단순 대수적 확대, 탑 법칙), 6단원(분해체), 8단원(자기동형군, 고정체, 갈루아 이론의 기본정리)과 10단원(ℂ 안의 분해체, 1 의 거듭제곱근을 붙인 체), 복소수 강의 6단원(1 의 n제곱근과 원 $\mathbb{T}$), 추상대수 강의 1단원(법 $n$의 단원군 $U(n)$), 3단원(유한 순환군의 부분군)과 4단원(라그랑주 정리), 정수론 2 강의 1단원(원시근)을 씁니다.

[[cyclotomic-field|원분체]]는 유리수를 옮긴 체 $\iota(\mathbb{Q})$에 $\omega_n = \exp(2\pi i/n)$을 붙인 체 $\iota(\mathbb{Q})(\omega_n)$입니다. $\omega_n$ 하나로 $1$의 $n$제곱근이 모두 들어오므로 이 체는 $X^n - 1$의 분해체이고, 5단원에서 본 원분다항식의 기약성 덕분에 원시 $n$제곱근 가운데 어느 것을 붙여도 같은 체이며 차수는 $\varphi(n)$입니다. 켤레에 닫혀 있다는 것과, $n$이 홀수이면 $2n$번째 원분체가 새것이 아니라는 것도 봅니다.

[[automorphisms-of-cyclotomic-field-into-units|1 의 n제곱근을 붙인 체의 자기동형과 단원군]]은 밑체를 $\mathbb{C}$의 아무 부분체 $F$로 두고, $F(\omega_n)$의 자기동형 $\sigma$가 $\omega_n$을 다른 원시 $n$제곱근 $\omega_n^a$로 보낸다는 데서 출발합니다. 지수 $a$는 법 $n$으로만 정해지므로 $\sigma$에 동치류 $\theta_n(\sigma) = [a] \in U(n)$을 대응시키고, 이것이 단사인 군 준동형임을 봅니다. 기약성을 쓰지 않으므로 전사인지는 아직 모릅니다.

[[galois-group-of-cyclotomic-field|원분체의 갈루아 군]]은 밑체가 $\iota(\mathbb{Q})$일 때 $\theta_n$이 전사, 곧 동형사상임을 보입니다. 까닭은 셈입니다: 갈루아 군의 원소 수는 차수 $\varphi(n)$이고 $U(n)$의 원소 수도 $\varphi(n)$입니다. 그래서 $\gcd(a, n) = 1$인 $a$마다 $\omega_n$을 $\omega_n^a$로 보내는 자기동형 $\sigma_a$가 정확히 하나 있고, 갈루아 이론의 기본정리를 $U(n)$의 말로 옮기면 원분체의 중간체는 $U(n)$의 부분군과 일대일로 대응합니다. 켤레는 $\sigma_{n-1}$이고, $n \ge 3$이면 그 고정체인 원분체 안의 실수 전체는 차수가 원분체의 절반인 중간체입니다.

[[subfields-of-cyclotomic-field-of-prime-order|소수 p 의 원분체의 중간체]]는 $n$이 소수 $p$일 때를 봅니다. 정수론 2 강의에서 본 원시근 덕분에 $U(p)$는 순환군이고, 유한 순환군의 부분군은 위수의 약수마다 하나씩이므로 $p$번째 원분체의 중간체도 $p - 1$의 약수 $e$마다 차수가 $e$인 것 $K_e$가 하나씩 있고, 포함은 차수의 나누어떨어짐과 같습니다. $p - 1$이 $2$의 거듭제곱이면 중간체가 차수 $2$씩 올라가는 사슬로 늘어섭니다.

[[cyclotomic-field-examples|원분체의 예]]는 $n = 5$, $8$, $7$에서 중간체를 모두 구합니다. 부분군이 고정하는 원소는 대개 그 부분군으로 $\omega_n$을 옮긴 값들을 더해서 찾습니다. 그 합이 $\iota(\mathbb{Q})$에 들어 버리는 경우도 있어서($n = 8$의 $\{\sigma_1, \sigma_5\}$에서는 $\omega_8 + \omega_8^5 = 0$) 그때는 다른 원소($\omega_8^2 = i$)를 찾습니다. 중간체의 차수가 소수이면 $\iota(\mathbb{Q})$ 밖의 그런 원소 하나를 붙인 체가 곧 중간체입니다. 그렇게 $\cos(2\pi/5) = (-1 + \sqrt{5})/4$, $8$번째 원분체 안의 $\iota(\mathbb{Q})(i)$, $\iota(\mathbb{Q})(\iota(\sqrt{2}))$, $\iota(\mathbb{Q})(\iota(\sqrt{2})\,i)$, 그리고 $7$번째 원분체 안의 차수 $3$인 실수 부분과 차수 $2$인 $\iota(\mathbb{Q})(\iota(\sqrt{7})\,i)$가 나옵니다.
