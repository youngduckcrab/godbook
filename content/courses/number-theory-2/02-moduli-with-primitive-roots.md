---
title: 원시근이 있는 법
summary: 오일러 피 함수의 값과 합동을 소수의 거듭제곱 법으로 올리는 보조정리를 준비한 뒤, 법 n의 원시근이 있는 것은 정확히 n이 1, 2, 4, pᵏ, 2pᵏ(p는 홀수인 소수)일 때임을 증명한다.
concepts:
  - euler-phi-of-prime-power
  - euler-phi-is-multiplicative
  - binomial-lifting-modulo-prime-powers
  - primitive-roots-modulo-odd-prime-powers
  - no-primitive-root-modulo-power-of-two
  - moduli-with-primitive-roots
  - primitive-roots-modulo-prime-powers-examples
---

이 단원은 1단원 "법 n에서의 위수와 원시근"과 다항식환과 체 1단원의 [[binomial-coefficient|이항계수]]를 먼저 읽는다고 가정합니다. 1단원에서 소수를 법으로 하는 원시근이 있다는 것을 보았습니다. 이 단원은 법이 소수가 아닐 때 원시근이 있는지를 묻고, 그 준비로 오일러 피 함수의 값을 구하는 방법과 소수의 거듭제곱 법에서 위수를 정하는 방법을 세웁니다.

[[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]는 $1$부터 $p^n$까지에서 $p$의 배수를 세어 지워 $\varphi(p^n) = p^{n-1}(p - 1)$을 얻습니다. [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]은 서로소인 두 법 $m$, $n$이 둘 다 $2$ 이상일 때 나머지의 짝이 $P_{mn}$과 $P_m \times P_n$을 하나씩 잇는다는 것으로 $\varphi(mn) = \varphi(m)\varphi(n)$을 보입니다. 같은 항목에서 $n \ge 3$이면 법 $n$에서 $-1$의 위수가 $2$이므로 $\varphi(n)$이 짝수라는 것도 얻습니다.

$x \equiv 1 \pmod p$이고 $x \ne 1$이면 $x - 1$을 나누는 $p$의 거듭제곱 가운데 가장 큰 것이 있습니다. [[binomial-lifting-modulo-prime-powers|법 pⁿ으로 올리는 보조정리]]는 $x$를 $p$제곱할 때마다 그 지수가 정확히 하나씩 올라간다는 것입니다. 홀수인 소수 $p$에서는 언제나, $p = 2$에서는 $x \equiv 1 \pmod 4$일 때 그렇고, 이로부터 법 $p^n$에서 $1 + p$의 위수가 $p^{n-1}$이고 법 $2^n$에서 $5$의 위수가 $2^{n-2}$라는 것을 얻습니다.

[[primitive-roots-modulo-odd-prime-powers|홀수인 소수의 거듭제곱 법의 원시근]]은 법 $p$의 원시근 $g$를 $p^{n-1}$제곱해 위수가 $p - 1$인 원소를 얻고, 위수가 $p^{n-1}$인 $1 + p$와 곱해 법 $p^n$의 원시근을 만듭니다. 출처 Stein 은 이 정리를 연습문제로 두고 힌트만 주며, 이 사이트는 그 힌트의 길로 증명을 씁니다. 같은 항목에서 법 $2p^n$의 원시근은 법 $p^n$의 원시근 가운데 홀수인 것이라는 것도 보입니다. [[no-primitive-root-modulo-power-of-two|2의 거듭제곱 법의 원시근]]은 $n \ge 3$이면 모든 홀수의 위수가 $2^{n-2}$를 나누어 법 $2^n$의 원시근이 없다는 것을 올리는 보조정리로 바로 보이고, 법 $1$, $2$, $4$에는 원시근이 있다는 것을 함께 적습니다.

[[moduli-with-primitive-roots|원시근이 있는 법]]은 앞의 결과를 모아 분류를 마칩니다. 출처의 답은 단원군을 소수의 거듭제곱 법의 단원군들의 직곱으로 나누어 보이지만, 이 사이트는 직곱을 쓰지 않고, $3$ 이상이고 서로소인 두 인수로 나뉘는 법에서는 모든 수의 $\varphi(n)/2$제곱이 $1$과 합동이라는 것으로 보입니다. [[primitive-roots-modulo-prime-powers-examples|원시근이 있는 법의 예]]는 법 $25$, $50$, $27$, $54$에서 원시근을 만들고 법 $63$에 원시근이 없음을 보입니다.
