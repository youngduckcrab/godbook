---
title: 하이네의 변환 공식
title_en: Heine's Transformation Formula
aliases: ["하이네 변환", "하이네의 합 공식", "q-가우스 합", "Heine's transformation", "Heine's 2φ1 transformation", "q-Gauss sum"]
kind: theorem
field: combinatorics
msc: ["33D15", "05A30"]
level: undergrad
summary: "q-포흐하머 기호가 위아래에 둘씩 놓인 급수를 다른 매개변수를 갖는 같은 모양의 급수로 바꾸는 하이네의 등식을 형식적 멱급수환에서 증명한다. q-이항급수를 두 번 쓰고 이중합의 순서를 바꾼다. 이어 급수의 합이 무한곱으로 쓰이는 특별한 경우를 얻는다."
requires: [ring, formal-power-series, summable-family-of-power-series, product-over-a-finite-set-in-a-commutative-ring, q-shifted-factorial, q-binomial-series]
proof: full
sources:
  - ref: gasper-q-series-lecture-notes
    loc: "3.1 Basic hypergeometric series, (3.1.9), p. 13; 3.4 Heine's 2φ1 transformation and summation formulas, (3.4.1)–(3.4.6), p. 18, (3.4.8), (3.4.9), p. 19"
    checked: original
    note: "(1)이 (3.4.2)이다. 출처의 b, c, z 가 이 항목의 bq, cq, zq 이고, 출처의 (c/b; q)_m b^m 이 이 항목에서는 b − cq^i 들의 곱이어서 b 로 나누지 않는다. 출처는 |z| < 1, |b| < 1 인 수렴하는 급수로 진술하고, 토메의 q-적분 표현을 급수로 고쳐 써서 얻으며, q-이항정리와 이중 급수의 조작으로 하는 유도는 다른 책을 가리킨다. (2)가 (3.4.9)이다. 출처는 (3.4.2)에서 z = c/ab 로 두고 남은 급수를 q-이항정리로 더하며, 이 합 공식을 가우스의 합 공식의 q-유사라고 적는다. (3.4.3)은 (3.4.2)와 같은 식이고, (3.4.4)–(3.4.6)은 변환을 되풀이해 얻는 다른 꼴이다. 이 항목은 뒤의 셋을 싣지 않는다. 예시 '$b = c$인 경우'에서 왼쪽의 급수가 q-이항급수가 되는 것은 (3.1.9)에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$은 단위원을 갖는 가환환([[ring|환]]의 뜻)이고, $R[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이다. 무한합은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합이고, $(a; q)_m$과 $(a; q)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이며, $\prod_{i=0}^{m-1}$은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]이다($m = 0$이면 빈 곱 $1$이다). $\frac{g}{f}$는 가역인 $f$에 대하여 $g f^{-1}$이다. $a, b, c, z \in R[[{q}]]$라 하자. 아래의 분모는 모두 상수항이 $1$이어서 가역이다. 다음이 성립하고, 나오는 족은 모두 합산 가능하다.

1. (변환 공식)
   $$
   \begin{aligned}
   &\sum_{n \ge 0} \frac{(a; q)_n\, (bq; q)_n}{(q; q)_n\, (cq; q)_n}\, z^n q^n \\
   &= \frac{(bq; q)_{\infty}\, (azq; q)_{\infty}}{(cq; q)_{\infty}\, (zq; q)_{\infty}} \\
   &\quad \cdot \sum_{m \ge 0} \frac{(zq; q)_m\, q^m}{(q; q)_m\, (azq; q)_m} \\
   &\qquad\qquad \cdot \prod_{i=0}^{m-1} (b - cq^i)
   \end{aligned}
   $$
2. (합이 곱이 되는 경우) $c = abzq$이면 다음이 성립한다.
   $$
   \begin{aligned}
   &\sum_{n \ge 0} \frac{(a; q)_n\, (bq; q)_n}{(q; q)_n\, (abzq^2; q)_n}\, z^n q^n \\
   &\quad = \frac{(azq; q)_{\infty}\, (bzq^2; q)_{\infty}}{(zq; q)_{\infty}\, (abzq^2; q)_{\infty}}
   \end{aligned}
   $$
:::

:::english
$R$ is a commutative ring with unity (in the sense of the entry on rings), and $R[[{q}]]$ is the ring of formal power series with the indeterminate written $q$. Infinite sums are sums of summable families of power series, $(a; q)_m$ and $(a; q)_{\infty}$ are as in the entry on the $q$-Pochhammer symbol, and $\prod_{i=0}^{m-1}$ is a product over a finite set with values in a commutative ring (for $m = 0$ it is the empty product $1$). $\frac{g}{f}$ means $g f^{-1}$ for a unit $f$. Let $a, b, c, z \in R[[{q}]]$. All denominators below have constant term $1$ and hence are units. The following hold, and all families that occur are summable.

1. (The transformation formula)
   $$
   \begin{aligned}
   &\sum_{n \ge 0} \frac{(a; q)_n\, (bq; q)_n}{(q; q)_n\, (cq; q)_n}\, z^n q^n \\
   &= \frac{(bq; q)_{\infty}\, (azq; q)_{\infty}}{(cq; q)_{\infty}\, (zq; q)_{\infty}} \\
   &\quad \cdot \sum_{m \ge 0} \frac{(zq; q)_m\, q^m}{(q; q)_m\, (azq; q)_m} \\
   &\qquad\qquad \cdot \prod_{i=0}^{m-1} (b - cq^i)
   \end{aligned}
   $$
2. (A case where the sum is a product) If $c = abzq$, then the following holds.
   $$
   \begin{aligned}
   &\sum_{n \ge 0} \frac{(a; q)_n\, (bq; q)_n}{(q; q)_n\, (abzq^2; q)_n}\, z^n q^n \\
   &\quad = \frac{(azq; q)_{\infty}\, (bzq^2; q)_{\infty}}{(zq; q)_{\infty}\, (abzq^2; q)_{\infty}}
   \end{aligned}
   $$
:::

## 직관

[[q-binomial-series|q-이항급수]]의 합은 무한곱 둘의 몫이었습니다. 위아래에 인수를 하나씩 더 놓은 (1)의 왼쪽은 일반적으로 그렇게 간단해지지 않습니다. 대신 같은 모양의 다른 급수로 바꿀 수 있습니다. 바뀐 급수가 더 다루기 쉬우면 이득입니다.

바꾸는 방법은 두 겹의 합입니다. $n$이 들어 있는 몫 $\frac{(bq; q)_n}{(cq; q)_n}$을 $\frac{(cq^{n+1}; q)_{\infty}}{(bq^{n+1}; q)_{\infty}}$의 상수배로 고쳐 쓰면 이것은 다시 q-이항급수로 펼쳐집니다. 그러면 $n$과 $m$에 걸친 이중합이 되고, $n$과 $m$이 얽힌 곳은 $q^{nm}$ 하나뿐입니다. 그래서 이번에는 $n$에 걸친 합을 먼저 q-이항급수로 더할 수 있습니다.

(2)는 바뀐 급수에서 위아래의 인수가 지워져 q-이항급수 하나만 남는 경우입니다.

## 증명

:::idea
q-이항급수의 합 공식을 한 번은 곱을 펼치는 데, 한 번은 급수를 접는 데 쓴다. 두 겹의 합의 순서를 바꾸어도 되는 것은 이중합이 합산 가능하기 때문이다.
:::

:::hint
q-이항급수의 합 공식의 (1)에 $y = bq^n$, $x = cq^n$을 넣는다.
:::

:::proof
$m \ge 0$인 정수마다 $P_m = \prod_{i=0}^{m-1} (b - cq^i)$로 쓴다.

**1의 증명.** $n \ge 0$이면 [[q-shifted-factorial|q-포흐하머 기호]]의 (1)에 의해 $(bq; q)_{\infty} = (bq; q)_n (bq^{n+1}; q)_{\infty}$이고 $c$에서도 그렇다. 나오는 원소는 모두 가역이므로(같은 항목의 (3))
$$
\begin{aligned}
&\frac{(bq; q)_n}{(cq; q)_n} \\
&\quad = \frac{(bq; q)_{\infty}}{(cq; q)_{\infty}} \cdot \frac{(cq^{n+1}; q)_{\infty}}{(bq^{n+1}; q)_{\infty}}
\end{aligned}
$$
이다. [[q-binomial-series|q-이항급수의 합 공식]]의 (1)에 $y = bq^n$, $x = cq^n$을 넣으면 $\prod_{i=0}^{m-1} (bq^n - cq^{n+i}) = q^{nm} P_m$이므로
$$
\frac{(cq^{n+1}; q)_{\infty}}{(bq^{n+1}; q)_{\infty}} = \sum_{m \ge 0} \frac{P_m\, q^m}{(q; q)_m}\, q^{nm}
$$
이다. $A_n = \frac{(a; q)_n}{(q; q)_n} z^n q^n$, $B_m = \frac{P_m q^m}{(q; q)_m}$으로 두면, (1)의 왼쪽은
$$
\frac{(bq; q)_{\infty}}{(cq; q)_{\infty}} \sum_{n \ge 0} \sum_{m \ge 0} A_n B_m q^{nm}
$$
이다.

q-이항급수의 합 공식에 의해 $(A_n)_{n \ge 0}$과 $(B_m)_{m \ge 0}$은 합산 가능하다. [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (5)의 (iii)과 (ii)에 의해 $(A_n B_m)_{(n, m)}$과 $(A_n B_m q^{nm})_{(n, m)}$도 합산 가능하다. 그러므로 같은 항목의 (4)에 의해 왼쪽의 족은 합산 가능하고 두 겹의 합의 순서를 바꿀 수 있다. $m$을 고정하고 q-이항급수의 합 공식의 (2)의 $z$에 $zq^m$을 넣으면
$$
\begin{aligned}
&\sum_{n \ge 0} A_n q^{nm} = \frac{(azq^{m+1}; q)_{\infty}}{(zq^{m+1}; q)_{\infty}} \\
&\quad = \frac{(azq; q)_{\infty}}{(zq; q)_{\infty}} \cdot \frac{(zq; q)_m}{(azq; q)_m}
\end{aligned}
$$
이다. 뒤의 등호는 첫 문단과 같은 까닭이다. 여기에 $B_m$을 곱하고 $m$에 걸쳐 더하면 (1)이다.

**2의 증명.** $c = abzq$이면 $b - cq^i = b(1 - azq \cdot q^i)$이므로 $P_m = b^m (azq; q)_m$이다. 따라서 (1)의 오른쪽의 급수는
$$
\begin{aligned}
&\sum_{m \ge 0} \frac{(zq; q)_m}{(q; q)_m}\, b^m q^m \\
&\quad = \frac{(bzq^2; q)_{\infty}}{(bq; q)_{\infty}}
\end{aligned}
$$
이다(q-이항급수의 합 공식의 (2)에서 $a$에 $zq$, $z$에 $b$를 넣은 것). (1)의 앞에 곱해진 $(bq; q)_{\infty}$와 지워지고 $cq = abzq^2$이므로 (2)이다.
:::

## 예시와 반례

:::example[$a = b = 0$, $c = z = 1$인 경우]
$P_m = \prod_{i=0}^{m-1} (-q^i) = (-1)^m q^{m(m-1)/2}$이고 $(zq; q)_m$은 분모의 $(q; q)_m$과 지워집니다. (1)은
$$
\begin{aligned}
&\sum_{n \ge 0} \frac{q^n}{(q; q)_n^2} \\
&\quad = \frac{1}{(q; q)_{\infty}^2} \sum_{m \ge 0} (-1)^m q^{m(m+1)/2}
\end{aligned}
$$
이 됩니다. 분모에 제곱이 있는 급수가 삼각수 지수만 갖는 합 $1 - q + q^3 - q^6 + \cdots$으로 바뀌었습니다. $\frac{1}{(q; q)_{\infty}^2} = 1 + 2q + 5q^2 + 10q^3 + \cdots$이므로 양쪽은 $1 + q + 3q^2 + 6q^3 + \cdots$입니다.
:::

:::example[$b = c$인 경우]
(1)의 왼쪽은 q-이항급수이고, 오른쪽에서는 $m \ge 1$일 때 $i = 0$인 인수 $b - c$가 $0$이므로 $m = 0$인 항 $1$만 남습니다. 앞의 곱에서 $(bq; q)_{\infty}$와 $(cq; q)_{\infty}$가 지워져 q-이항급수의 합 공식 (2)가 됩니다.
:::

:::counterexample[$c$를 정하지 않은 급수]
(2)의 오른쪽처럼 네 무한곱의 몫으로 쓰는 식은 $c = abzq$라는 조건에 기댑니다. $a = b = 0$, $z = 1$이면 조건은 $c = 0$이고 (2)는 $\sum_{n \ge 0} \frac{q^n}{(q; q)_n} = \frac{1}{(q; q)_{\infty}}$입니다. 여기서 $c$만 $1$로 바꾼 급수는 첫 예시의 것이고, $\frac{1}{(q; q)_{\infty}} = 1 + q + 2q^2 + \cdots$와 $2$차 계수부터 다릅니다. 이때는 (1)의 합이 남습니다.
:::

## 확인 질문

:::check[(1)의 오른쪽 급수에서 $b$로 나눈 $\frac{c}{b}$를 쓰지 않는 까닭은?]
$b$가 $R[[{q}]]$의 가역원이 아닐 수 있기 때문입니다. $b$가 가역이면 $\prod_{i=0}^{m-1} (b - cq^i) = b^m (cb^{-1}; q)_m$이므로 오른쪽도 왼쪽과 같은 모양, 곧 q-포흐하머 기호가 위아래에 둘씩 놓인 급수입니다. $b = 0$인 첫 예시는 이 꼴로 쓸 수 없습니다.
:::

:::check[$z = 0$이면 (1)은 무엇을 말하는가?]
왼쪽은 $1$이고, 오른쪽은 $\frac{(bq; q)_{\infty}}{(cq; q)_{\infty}} \sum_{m \ge 0} \frac{q^m}{(q; q)_m} \prod_{i=0}^{m-1} (b - cq^i)$입니다. 이 급수는 q-이항급수의 합 공식의 (1)에 의해 $\frac{(cq; q)_{\infty}}{(bq; q)_{\infty}}$이므로 곱은 $1$입니다.
:::
