---
title: "제곱수의 급수의 제곱"
title_en: "The Square of the Series over Square Exponents"
aliases: ["두 제곱수의 람베르트 급수 등식", "제곱의 급수의 제곱", "Lambert series identity for two squares"]
kind: theorem
field: number-theory
msc: ["11E25", "05A30", "11F27"]
level: undergrad
summary: "제곱수 자리에만 항이 있는 멱급수의 제곱을, 4 로 나눈 나머지가 1 인 지수와 3 인 지수의 분수꼴 멱급수들의 차로 쓰는 등식을 야코비 삼중곱에서 얻는다."
requires: [injective-surjective-bijective, even-and-odd, ring, ring-homomorphism, field, formal-power-series, invertible-formal-power-series, coefficientwise-limit, summable-family-of-power-series, formal-infinite-product, rescaling-substitution-of-power-series, q-shifted-factorial, jacobi-triple-product, gauss-square-and-triangular-identities, jacobi-cube-identity]
proof: full
sources:
  - ref: defranco-two-squares
    loc: "1 Introduction, (2), pp. 1–2; 2 Proof of Jacobi Triple Product, p. 3; 3.1 The vertices of G, (6)–(9), p. 4; 3.3 The vertices of G′, pp. 7–8; 3.6절, p. 11"
    checked: original
    note: "(1)이 출처의 (2)이다. 출처는 (2)가 두 제곱수의 합의 개수의 식과 같은 말이라고 적고, 히르시혼의 증명이 야코비 삼중곱에서 출발한다고 적는다(p. 2). (6)–(9)는 문자 a 가 든 세 무한곱 사이의 등식이고, 3.3절에서 그것을 a 로 미분하고(p. 7), 3.6절에서 a = 1 로 둔다(p. 11). 출처는 이 과정을 그래프의 짝짓기로 옮겨 전단사를 만든다. 이 항목의 증명도 삼중곱 하나를 지수의 홀짝으로 나누어 삼중곱 둘과 견주는 길이지만, 미분 대신 이중수에서 ε 의 계수를 읽는다. 출처의 2절은 야코비 삼중곱도 그래프의 짝짓기로 증명한다."
  - ref: gasper-q-series-lecture-notes
    loc: "2.2 Jacobi’s triple product identity and theta functions, (2.2.1), p. 10"
    checked: original
    note: "증명이 쓰는 야코비 삼중곱이다. 출처는 수렴하는 급수로 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$은 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $R[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이다. 무한한 집합 위의 합은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합이다. 상수항이 $1$인 $f$는 가역이고([[invertible-formal-power-series|형식적 멱급수의 역원]]) $\frac{g}{f}$는 $g f^{-1}$이다. 정수 계수는 $R$의 $1$의 정수배로 읽는다. 아래에 나오는 족은 모두 합산 가능하고, $R[[{q}]]$에서 다음이 성립한다.

1. (제곱수의 급수의 제곱)
   $$
   \begin{aligned}
   &\Bigl( \sum_{n \in \mathbb{Z}} q^{n^2} \Bigr)^2 \\
   &\ = 1 + 4 \sum_{n \ge 1} \Bigl( \frac{q^{4n-3}}{1 - q^{4n-3}} \\
   &\qquad\qquad\quad - \frac{q^{4n-1}}{1 - q^{4n-1}} \Bigr)
   \end{aligned}
   $$
2. (부호가 번갈아 나오는 꼴)
   $$
   \begin{aligned}
   &\Bigl( \sum_{n \in \mathbb{Z}} (-1)^n q^{n^2} \Bigr)^2 \\
   &\ = 1 - 4 \sum_{n \ge 1} \Bigl( \frac{q^{4n-3}}{1 + q^{4n-3}} \\
   &\qquad\qquad\quad - \frac{q^{4n-1}}{1 + q^{4n-1}} \Bigr)
   \end{aligned}
   $$
:::

:::english
$R$ is a commutative ring with unity (in the sense of the entry on rings) and $R[[{q}]]$ is the ring of formal power series with the indeterminate written $q$. Sums over infinite sets are sums of summable families of power series. A series $f$ with constant term $1$ is a unit (see the entry on inverses of formal power series) and $\frac{g}{f}$ means $g f^{-1}$. Integer coefficients are read as integer multiples of the $1$ of $R$. All families below are summable, and the following hold in $R[[{q}]]$.

1. (Square of the series over squares)
   $$
   \begin{aligned}
   &\Bigl( \sum_{n \in \mathbb{Z}} q^{n^2} \Bigr)^2 \\
   &\ = 1 + 4 \sum_{n \ge 1} \Bigl( \frac{q^{4n-3}}{1 - q^{4n-3}} \\
   &\qquad\qquad\quad - \frac{q^{4n-1}}{1 - q^{4n-1}} \Bigr)
   \end{aligned}
   $$
2. (Form with alternating signs)
   $$
   \begin{aligned}
   &\Bigl( \sum_{n \in \mathbb{Z}} (-1)^n q^{n^2} \Bigr)^2 \\
   &\ = 1 - 4 \sum_{n \ge 1} \Bigl( \frac{q^{4n-3}}{1 + q^{4n-3}} \\
   &\qquad\qquad\quad - \frac{q^{4n-1}}{1 + q^{4n-1}} \Bigr)
   \end{aligned}
   $$
:::

## 직관

왼쪽의 제곱을 펼치면 $q^{a^2 + b^2}$이 정수의 쌍 $(a, b)$마다 하나씩 나옵니다. 그래서 (1)은 수를 두 제곱수의 합으로 쓰는 방법의 수에 관한 등식입니다. 오른쪽의 $\frac{q^m}{1 - q^m}$은 $q^m + q^{2m} + q^{3m} + \cdots$이므로 $m$의 배수마다 $1$을 하나씩 놓습니다. 배수를 세는 급수가 제곱수를 세는 급수와 같다는 것이 이 등식의 내용입니다. 방법의 수로 읽는 일은 다음 항목에서 합니다.

증명의 실마리는 야코비 삼중곱을 두 번 쓰는 것입니다. 삼중곱의 합 $\sum (-1)^n z^n q^{n(n+1)/2}$을 짝수 번째와 홀수 번째로 나누면 두 합이 다시 삼중곱의 꼴이 됩니다. $z = 1$을 넣으면 양쪽이 $0$이어서 아무것도 말해 주지 않습니다. 그래서 $z = 1$에서 조금 벗어난 값을 넣고 벗어난 만큼에 비례하는 항을 견줍니다. 해석학이라면 $z = 1$에서 미분하는 일입니다. 여기서는 $\varepsilon^2 = 0$인 이중수를 써서 $z = 1 + 2\varepsilon$을 넣고 $\varepsilon$의 계수를 읽습니다. 무한곱의 인수마다 $\varepsilon$에 비례하는 항이 하나씩 나와 더해지고, 그것이 분수꼴의 합이 됩니다.

## 증명

:::idea
이중수의 환에서 $z = 1 + 2\varepsilon$으로 야코비 삼중곱을 쓰고, 합을 $n$의 홀짝으로 나누어 밑이 $q^4$인 삼중곱 둘로 바꾼다. $\varepsilon$의 계수를 견주면 (2)가 나오고, $q$에 $-q$를 넣으면 (1)이다.
:::

:::hint
$(z^{-1}; q)_{\infty} = (1 - z^{-1})(z^{-1}q; q)_{\infty}$이고 $1 - z^{-1} = 2\varepsilon$이다.
:::

:::hint
$u = 1 + 4\varepsilon$이면 $1 + uq^m = (1 + q^m)\bigl(1 + 4\varepsilon \frac{q^m}{1 + q^m}\bigr)$이다. $\varepsilon^2 = 0$이므로 이런 인수의 무한곱에서는 $\varepsilon$에 대한 일차항만 남는다.
:::

:::proof
먼저 $R = \mathbb{Z}$라 하고 (2)를 보인다. $\Lambda$를 $\mathbb{Z}$ 위의 [[jacobi-cube-identity|이중수의 환]]이라 하고 $\varepsilon$, $\pi$, $\delta$를 그 항목의 (1)의 것이라 하자. $\mathbb{Z}[[{q}]]$의 원소를 $\Lambda[[{q}]]$에서 쓸 때에는 계수를 $\iota$로 옮긴 것으로 읽는다. $\pi \circ \iota$가 항등함수이므로, 그렇게 읽은 $f$에 대하여 $f^{\pi}$는 처음의 $f$이다([[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (8)). 자연수 $m$에 대하여
$$
f_m = \frac{q^m}{1 + q^m}
$$
으로 두고, $i = 1, 3$에 대하여 $T_i$를 $4$로 나눈 나머지가 $i$인 자연수 $m$ 전체에 걸친 $f_m$의 합이라 하자. $n < m$이면 $\operatorname{coef}_n(f_m) = 0$이므로 이 족은 합산 가능하다(합산 가능한 족의 (2)의 (i)).

**첫째 단계: 삼중곱을 나눈다.** 이중수의 (1)의 (iii)에 의해 $z = 1 + 2\varepsilon$은 $\Lambda$의 가역원이고 $z^{-1} = 1 - 2\varepsilon$이다. $u = z^2$으로 두면 $u = 1 + 4\varepsilon$이고 $u^{-1} = 1 - 4\varepsilon$이다. [[jacobi-triple-product|야코비 삼중곱]]의 (2)의 첫째 등식에서
$$
\begin{aligned}
&(q; q)_{\infty}\, (zq; q)_{\infty}\, (z^{-1}; q)_{\infty} \\
&\quad = \sum_{n \in \mathbb{Z}} (-1)^n z^n q^{n(n+1)/2}
\end{aligned}
$$
이다. 오른쪽을 짝수 $n = 2m$에 걸친 합과 홀수 $n = 2m - 1$에 걸친 합으로 나눈다(합산 가능한 족의 (4)와 (3)의 (i). $m$에 $2m$을, $m$에 $2m - 1$을 대응시키는 함수는 $\mathbb{Z}$에서 짝수 전체와 홀수 전체로의 전단사이다). $\frac{2m(2m+1)}{2} = m(2m+1)$이고 $\frac{(2m-1)2m}{2} = m(2m-1)$이므로
$$
\begin{aligned}
A &= \sum_{m \in \mathbb{Z}} u^m q^{m(2m+1)}, \\
B &= \sum_{m \in \mathbb{Z}} u^m q^{m(2m-1)}
\end{aligned}
$$
으로 두면 오른쪽은 $A - z^{-1}B$이다.

**둘째 단계: 두 합을 곱으로 바꾼다.** 야코비 삼중곱의 (3)에서 $k = 4$로 두면 지수는 $2m(m + 1) + lm$이다. $l = -1$이면 $m(2m + 1)$이고 $l = -3$이면 $m(2m - 1)$이다. 두 경우 모두 $-4 \le l \le 0$이므로
$$
\begin{aligned}
A &= (q^4; q^4)_{\infty}\, (-uq^3; q^4)_{\infty} \\
&\qquad \cdot (-u^{-1}q; q^4)_{\infty}, \\
B &= (q^4; q^4)_{\infty}\, (-uq; q^4)_{\infty} \\
&\qquad \cdot (-u^{-1}q^3; q^4)_{\infty}
\end{aligned}
$$
이다.

**셋째 단계: $\varepsilon$의 일차항을 꺼낸다.** 부호 $s \in \{1, -1\}$에 대하여 $1 + 4s\varepsilon$을 생각한다. 자연수 $m$에 대하여
$$
\begin{aligned}
&1 + (1 + 4s\varepsilon)q^m \\
&\quad = (1 + q^m)(1 + 4s\varepsilon f_m)
\end{aligned}
$$
이다. $i = 1, 3$이라 하고 $4$로 나눈 나머지가 $i$인 자연수 $m$ 전체의 집합을 $I$라 하자. 왼쪽을 모든 $m \in I$에 걸쳐 곱한 것이 $(-(1 + 4s\varepsilon)q^i; q^4)_{\infty}$이다. [[formal-infinite-product|형식적 무한곱]]의 (5)에 의해 이 곱은 $\prod_{m \in I} (1 + q^m)$과 $\prod_{m \in I} (1 + 4s\varepsilon f_m)$의 곱이다. 뒤의 곱을 형식적 무한곱의 (7)의 (ii)로 펼치면, 원소가 둘 이상인 $J$의 항은 $\varepsilon^2 = 0$을 인수로 가져 $0$이고, 남는 것은 $J = \emptyset$과 원소가 하나인 $J$의 항이다. 따라서 합산 가능한 족의 (3)과 (5)의 (ii)에 의해
$$
\begin{aligned}
&(-(1 + 4s\varepsilon)q^i; q^4)_{\infty} \\
&\quad = (-q^i; q^4)_{\infty}\, (1 + 4s\varepsilon T_i)
\end{aligned}
$$
이다. $C = (q^4; q^4)_{\infty} (-q; q^4)_{\infty} (-q^3; q^4)_{\infty}$로 두자. 위의 식을 $A$에는 $(i, s) = (3, 1), (1, -1)$로, $B$에는 $(1, 1), (3, -1)$로 쓰고 $\varepsilon^2 = 0$을 쓰면
$$
\begin{aligned}
A &= C\bigl(1 + 4\varepsilon(T_3 - T_1)\bigr), \\
B &= C\bigl(1 - 4\varepsilon(T_3 - T_1)\bigr)
\end{aligned}
$$
이다. $z^{-1} = 1 - 2\varepsilon$이므로 $z^{-1}B = C\bigl(1 - 2\varepsilon - 4\varepsilon(T_3 - T_1)\bigr)$이고
$$
\begin{aligned}
&A - z^{-1}B \\
&\quad = \varepsilon\, C\bigl(2 + 8(T_3 - T_1)\bigr)
\end{aligned}
$$
이다.

**넷째 단계: 계수를 견준다.** [[q-shifted-factorial|q-포흐하머 기호]]의 (1)에 의해 $(z^{-1}; q)_{\infty} = 2\varepsilon\, (z^{-1}q; q)_{\infty}$이다. 그러므로 $G = 2(q; q)_{\infty} (zq; q)_{\infty} (z^{-1}q; q)_{\infty}$로 두면 첫째 단계의 왼쪽은 $\varepsilon G$이고
$$
\varepsilon G = \varepsilon\, C\bigl(2 + 8(T_3 - T_1)\bigr)
$$
이다. 양쪽의 계수를 $\delta$로 옮기면 이중수의 (1)의 (v)에 의해 $G^{\pi} = C\bigl(2 + 8(T_3 - T_1)\bigr)$이다. $\pi(z) = \pi(z^{-1}) = 1$이고 $\pi$는 환 준동형이므로 q-포흐하머 기호의 (7)에 의해 $G^{\pi} = 2(q; q)_{\infty}^3$이다. $\mathbb{Z}[[{q}]]$에서 $2g = 2h$이면 계수마다 견주어 $g = h$이므로
$$
\begin{aligned}
&(q; q)_{\infty}^3 \\
&\quad = C\bigl(1 + 4(T_3 - T_1)\bigr)
\end{aligned}
$$
이다.

**다섯째 단계: $C$를 정리한다.** q-포흐하머 기호의 (4)에 의해 $(-q; q^4)_{\infty} (-q^3; q^4)_{\infty} = (-q; q^2)_{\infty}$이고 $(-q; q^2)_{\infty} (-q^2; q^2)_{\infty} = (-q; q)_{\infty}$이다. (5)에 의해 $(q^4; q^4)_{\infty} = (q^2; q^2)_{\infty} (-q^2; q^2)_{\infty}$이고 $(q^2; q^2)_{\infty} = (q; q)_{\infty} (-q; q)_{\infty}$이다. 따라서
$$
\begin{aligned}
C &= (q^2; q^2)_{\infty}\, (-q^2; q^2)_{\infty}\, (-q; q^2)_{\infty} \\
&= (q^2; q^2)_{\infty}\, (-q; q)_{\infty} \\
&= (q; q)_{\infty}\, (-q; q)_{\infty}^2
\end{aligned}
$$
이다. $C$는 가역이므로(q-포흐하머 기호의 (3)) 넷째 단계의 등식의 양쪽에 $C^{-1}$을 곱해
$$
\begin{aligned}
&\Bigl( \frac{(q; q)_{\infty}}{(-q; q)_{\infty}} \Bigr)^2 \\
&\quad = 1 + 4(T_3 - T_1)
\end{aligned}
$$
을 얻는다. [[gauss-square-and-triangular-identities|가우스의 제곱수와 삼각수 등식]]의 (1)에 의해 왼쪽은 $\bigl( \sum_{n \in \mathbb{Z}} (-1)^n q^{n^2} \bigr)^2$이다. $T_1 = \sum_{n \ge 1} f_{4n-3}$이고 $T_3 = \sum_{n \ge 1} f_{4n-1}$이므로 합산 가능한 족의 (5)의 (i)에 의해 이것이 $\mathbb{Z}$에서의 (2)이다.

**여섯째 단계: (1)을 얻는다.** $P = \sum_{n \in \mathbb{Z}} q^{n^2}$이라 하자. 가우스의 등식의 (4)에 의해 (2)의 왼쪽은 $P(-q)^2$이고, 여기에 다시 $-q$를 넣으면 $P^2$이다([[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (1)과 (4)). 홀수 $m$에 대하여 $(-q)^m = -q^m$이므로, $f_m$의 $q$에 $-q$를 넣은 것은 대입의 (1)과 (2)의 (iv)에 의해
$$
\frac{-q^m}{1 - q^m}
$$
이다. 대입의 (2)의 (ii)에 의해 합은 항마다 대입한 것의 합이므로, (2)의 양쪽에 $-q$를 넣으면 (1)이 된다.

**일반 환.** $c$를 $c \cdot 1$로 보내는 환 준동형 $\varphi : \mathbb{Z} \to R$로 두 등식의 계수를 옮긴다. $f$에 $f^{\varphi}$를 대응시키는 함수는 $1$을 $1$로, $q$를 $q$로 보내는 환 준동형이고 역원을 역원으로 보내며(계수별 극한의 (8)의 (ii)), 합산 가능한 족의 합을 옮긴 족의 합으로 보낸다(합산 가능한 족의 (8)). 따라서 $R[[{q}]]$에서도 (1)과 (2)가 성립한다.
:::

## 예시와 반례

:::example[(1)의 처음 몇 계수]
$5$차까지 $\sum_{n \in \mathbb{Z}} q^{n^2} = 1 + 2q + 2q^4$이고, 제곱하면 $1 + 4q + 4q^2 + 4q^4 + 8q^5$입니다. 오른쪽에서는 지수가 $1$과 $5$인 분수꼴에서 $(q + q^2 + q^3 + q^4 + q^5) + q^5$이, 지수가 $3$인 분수꼴에서 $q^3$이 나옵니다. 차는 $q + q^2 + q^4 + 2q^5$이고, $4$배하고 $1$을 더하면 왼쪽과 같습니다.
:::

:::example[증명에 나온 $C$의 처음 몇 계수]
$4$차까지 $C = (1 - q^4)(1 + q)(1 + q^3) = 1 + q + q^3$입니다. $(1 - q^4)(1 + q + q^3 + q^4)$에서 $q^4$이 지워지기 때문입니다. $T_3 - T_1$은 $4$차까지 $q^3 - (q - q^2 + q^3 - q^4) = -q + q^2 + q^4$이므로 $1 + 4(T_3 - T_1) = 1 - 4q + 4q^2 + 4q^4$입니다. 둘을 곱하면 $1 - 3q + 0q^2 + 5q^3 + 0q^4$이고, 이것은 야코비의 세제곱 등식이 주는 $(q; q)_{\infty}^3 = 1 - 3q + 5q^3 - 7q^6 + \cdots$과 맞습니다.
:::

:::counterexample[이중수 대신 $z = 1$을 넣기]
$z = 1$을 그대로 넣으면 $u = 1$이고 $A$와 $B$는 모두 $C$가 되어 첫째 단계의 등식은 $0 = C - C$입니다. 옳은 등식이지만 $T_1$, $T_3$에 대해 아무것도 말하지 않습니다. $z = 1 + 2\varepsilon$으로 두었을 때 $\varepsilon$의 계수로 나타나는 정보가 $z = 1$에서는 사라집니다.
:::

:::counterexample[(1)에서 분모의 부호만 바꾸기]
(1)의 분모를 $1 + q^m$으로 바꾸면 등식이 깨집니다. $\frac{q}{1 + q} = q - q^2 + \cdots$이므로 오른쪽의 $2$차 계수가 $-4$가 되지만, 왼쪽의 $2$차 계수는 $2 \cdot 2 = 4$입니다. (2)처럼 왼쪽의 부호와 $4$ 앞의 부호를 함께 바꾸어야 맞습니다.
:::

## 확인 질문

:::check[$R = \mathbb{Z}_2$일 때 (1)의 양쪽은 무엇인가?]
왼쪽은 $1 + 2(\cdots)$의 제곱이므로 $1$입니다. 오른쪽은 $4 = 0$이므로 $1$입니다. 이 환에서는 두 분수꼴의 합에 대해 아무것도 알려 주지 않습니다.
:::

:::check[(1)의 양쪽에서 $9$차 계수를 구하여라.]
왼쪽에서 $a^2 + b^2 = 9$인 정수의 쌍은 $(\pm 3, 0)$과 $(0, \pm 3)$의 넷이므로 $4$입니다. 오른쪽에서 $\frac{q^m}{1 - q^m}$의 $9$차 계수는 $m$이 $9$의 약수일 때 $1$입니다. $m = 1$과 $m = 9$는 더해지고 $m = 3$은 빼지므로 $4(2 - 1) = 4$입니다.
:::
