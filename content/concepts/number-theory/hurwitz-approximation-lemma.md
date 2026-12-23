---
title: 수체의 원소를 정수환의 원소로 어림하기
title_en: Hurwitz's Approximation Lemma
aliases: [후르비츠의 어림 보조정리, 후르비츠 보조정리, 노름으로 하는 어림, Hurwitz constant, approximation of elements of a number field by integers]
kind: lemma
field: number-theory
msc: ["11R04", "11R29"]
level: undergrad
summary: "수체 K 마다 자연수 M 이 있어, K 의 모든 원소 γ 는 M 이하의 어떤 자연수 t 를 곱하면 정수환의 원소와의 차의 노름의 절댓값이 1 보다 작아진다. 정수 기저에 관한 좌표의 소수 부분을 칸에 나눠 담고 비둘기집 원리를 쓴다."
requires: [number-field, embeddings-of-a-number-field, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, integral-basis, splitting-fields-in-complex-numbers, modulus-of-complex-number, complex-triangle-inequality, product-over-a-finite-set-in-a-commutative-ring, finite-sum-of-reals, well-ordering-principle, archimedean-property, floor-function, pigeonhole-principle, number-of-functions, finite-set, number-of-elements-is-unique, order-properties-of-reals, integral-basis-of-cubic-fields]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "12장 Ideal-Class Group and the Class Number, Lemma 70 p.66, 증명 pp.67–69, 그 가운데 노름의 어림과 Lemma 71 p.68"
    checked: original
    note: "Lemma 70 은 (3)이고, 증명 안에서 (2)를 보인 뒤 노름의 곱셈성으로 (3)을 얻는다. 출처는 이 논법을 1895년의 후르비츠에게 돌린다('an ingenious geometric argument due to A. Hurwitz in 1895'). 상수 C 와 M = mⁿ 의 꼴은 출처의 것과 같다. 출처의 m 은 C 의 n제곱근보다 큰 정수이면 되고, 이 항목은 가장 작은 것을 쓴다. p.68 의 노름의 어림이 (1)이다. 출처는 γ 의 1 배부터 mⁿ + 1 배까지를 단위 상자를 나눈 작은 상자에 담고, 이 항목은 0 배부터 mⁿ 배까지를 바닥 함수로 정한 번호의 열에 대응시킨다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/ClassNumber/Finite.lean: normBound :46–57, norm_le :74–86, norm_lt :88–114, cardM :140–149, exists_mem_finsetApprox :190–239, exists_mem_finset_approx' :241–258"
    checked: original
    note: "normBound 는 이 항목의 C 자리에 오는 정수로, 곱셈 행렬의 성분의 최댓값과 차수의 계승으로 정한다. norm_le 과 norm_lt 가 (1), exists_mem_finset_approx' 이 (3)에 해당한다. 출처는 정수환 대신 유클리드 정역 위의 확대에서, 노름 대신 알맞은 절댓값을 쓴 꼴로 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수는 [[number-field|수체]]의 것이고, $\operatorname{Emb}(K)$와 매장의 값은 [[embeddings-of-a-number-field|수체의 매장]], $\operatorname{Nm}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 정수 기저는 [[integral-basis|정수 기저의 존재]]의 것이다. $\iota$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이고, $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. 유한집합 위의 곱은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다.

$K$는 차수가 $n$인 수체이고, $w_1, \dots, w_n$은 $K$의 정수 기저이다. 실수
$$
C = \prod_{\sigma \in \operatorname{Emb}(K)} \Bigl( \sum_{j=1}^{n} |\sigma(w_j)| \Bigr)
$$
를 두고, $m^n > C$인 가장 작은 자연수를 $m$이라 하고, $M = m^n$으로 두자. $C$, $m$, $M$은 정수 기저에 따라 정해지는 수이다.

1. (노름의 어림) $x_1, \dots, x_n$이 유리수이고 $X$가 $0$ 이상인 실수이며 모든 $j$에서 $|x_j| \le X$이면
   $$
   \Bigl| \operatorname{Nm}_K\Bigl( \sum_{j=1}^{n} \iota(x_j)\,w_j \Bigr) \Bigr| \le C X^n
   $$
   이다.
2. (정수환의 원소로 어림하기) 모든 $\gamma \in K$에 대하여, $1 \le t \le M$인 정수 $t$와 $\omega \in \mathcal{O}_K$가 있어
   $$
   |\operatorname{Nm}_K(\iota(t)\gamma - \omega)| < 1
   $$
   이다.
3. (나머지가 작은 나눗셈) $\alpha, \beta \in \mathcal{O}_K$이고 $\beta \ne 0$이면, $1 \le t \le M$인 정수 $t$와 $\omega \in \mathcal{O}_K$가 있어
   $$
   \begin{aligned}
   &|\operatorname{Nm}_K(\iota(t)\alpha - \omega\beta)| \\
   &\quad < |\operatorname{Nm}_K(\beta)|
   \end{aligned}
   $$
   이다.
:::

:::english
Number fields, embeddings, $\operatorname{Nm}_K$, $\mathcal{O}_K$, integral bases, the modulus $|z|$, and products over finite sets are as in the corresponding entries.

Let $K$ be a number field of degree $n$ and $w_1, \dots, w_n$ an integral basis of $K$. Put
$$
C = \prod_{\sigma \in \operatorname{Emb}(K)} \Bigl( \sum_{j=1}^{n} |\sigma(w_j)| \Bigr),
$$
let $m$ be the least positive integer with $m^n > C$, and put $M = m^n$. The numbers $C$, $m$, $M$ are determined by the integral basis.

1. (Estimate of the norm) If $x_1, \dots, x_n$ are rational and $X \ge 0$ is a real number with $|x_j| \le X$ for all $j$, then
   $$
   \Bigl| \operatorname{Nm}_K\Bigl( \sum_{j=1}^{n} \iota(x_j)\,w_j \Bigr) \Bigr| \le C X^n .
   $$
2. (Approximation by integers) For every $\gamma \in K$ there are an integer $t$ with $1 \le t \le M$ and $\omega \in \mathcal{O}_K$ such that
   $$
   |\operatorname{Nm}_K(\iota(t)\gamma - \omega)| < 1 .
   $$
3. (Division with a small remainder) If $\alpha, \beta \in \mathcal{O}_K$ and $\beta \ne 0$, there are an integer $t$ with $1 \le t \le M$ and $\omega \in \mathcal{O}_K$ such that
   $$
   \begin{aligned}
   &|\operatorname{Nm}_K(\iota(t)\alpha - \omega\beta)| \\
   &\quad < |\operatorname{Nm}_K(\beta)| .
   \end{aligned}
   $$
:::

## 직관

정수에서는 $\alpha$를 $\beta$로 나누면 나머지가 $\beta$보다 작습니다. 정수환에서 노름으로 크기를 재면 이런 나눗셈이 늘 되지는 않습니다. $\alpha/\beta$ 근처에 정수환의 원소가 없을 수 있기 때문입니다. 그런데 $\alpha$를 그대로 두지 않고 $1$배, $2$배, …, $M$배 해 보아도 된다면 어떨까요? 그 가운데 하나는 반드시 $\beta$의 배수에 가까워집니다. 게다가 시험해 볼 배수의 개수 $M$은 수체만 보고 미리 정할 수 있습니다.

비둘기집 원리가 그 까닭입니다. $\gamma = \alpha/\beta$의 배수 $0, \gamma, 2\gamma, \dots, M\gamma$를 정수 기저로 쓰고 좌표마다 소수 부분만 남깁시다. 그러면 $M + 1$개의 점이 단위 상자 안에 놓입니다. 상자를 한 변이 $1/m$인 $M = m^n$개의 칸으로 나누면 같은 칸에 드는 두 점이 있습니다. 두 배수의 차는 정수환의 원소에 좌표마다 $1/m$보다 가깝습니다. 좌표가 작으면 (1)에 의해 노름도 작습니다.

$t$가 고정된 한계 안에 있다는 점이 뒤에서 중요합니다. $1$부터 $M$까지의 수를 모두 곱한 수 하나가 모든 $t$를 한꺼번에 대신할 수 있기 때문입니다.

## 증명

:::idea
노름은 매장의 값의 곱이므로 좌표의 크기로 어림할 수 있습니다. 이것이 (1)입니다. (2)는 $\gamma$의 배수 $M + 1$개의 소수 부분을 $m^n$개의 칸에 담아 같은 칸에 드는 두 배수의 차를 봅니다. (3)은 (2)를 $\gamma = \alpha\beta^{-1}$에 쓰고 노름의 곱셈성으로 $\beta$를 곱해 돌려놓습니다.
:::

:::hint
$0 \le j \le M$인 $j$마다 $j\gamma$의 좌표의 소수 부분에 $m$을 곱하고 바닥을 취해 보세요. 나올 수 있는 정수의 열은 몇 개일까요?
:::

:::proof
**$C$, $m$, $M$이 정해진다.** $\sigma \in \operatorname{Emb}(K)$마다 $\sum_{j} |\sigma(w_j)|$는 $0$ 이상인 실수이므로 $C$는 $0$ 이상인 실수이다. [[archimedean-property|아르키메데스 성질]]에 의해 $C < k$인 자연수 $k$가 있고 $k \le k^n$이므로 $k^n > C$이다. [[well-ordering-principle|정렬 원리]]의 2에 의해 $m^n > C$인 가장 작은 자연수 $m$이 있다.

**(1)** $\delta = \sum_{j} \iota(x_j)\,w_j$로 두자. $\sigma \in \operatorname{Emb}(K)$이면 수체의 매장의 (1)의 (i)에 의해 $\sigma(\delta) = \sum_j \iota(x_j)\,\sigma(w_j)$이다. 복소수의 절댓값의 (3), (5)와 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)를 되풀이해 쓰면([[finite-sum-of-reals|실수의 유한 합]])
$$
\begin{aligned}
|\sigma(\delta)| &\le \sum_{j=1}^{n} |x_j|\,|\sigma(w_j)| \\
&\le X \sum_{j=1}^{n} |\sigma(w_j)|
\end{aligned}
$$
이다. 수체의 노름과 대각합의 (1)과 복소수의 절댓값의 (3), (5)에 의해 $|\operatorname{Nm}_K(\delta)|$는 $n$개의 실수 $|\sigma(\delta)|$의 곱이다. $0$ 이상인 실수의 부등식은 곱해도 되므로([[order-properties-of-reals|실수의 순서의 성질]]의 (11)) 이 곱은 $n$개의 $X \sum_j |\sigma(w_j)|$의 곱인 $C X^n$ 이하이다. $|\operatorname{Emb}(K)| = n$이라는 것은 수체의 매장의 (2)이다.

**(2)** $w_1, \dots, w_n$은 $K$의 기저이므로 $\gamma = \sum_{i} \iota(g_i)\,w_i$인 유리수 $g_1, \dots, g_n$이 있다. $j \in \{0, 1, \dots, M\}$과 $i \in \{1, \dots, n\}$마다
$$
\begin{aligned}
f_{j,i} &= j g_i - \lfloor j g_i \rfloor, \\
c_{j,i} &= \lfloor m f_{j,i} \rfloor
\end{aligned}
$$
로 두자. [[floor-function|바닥 함수]]의 (3)에 의해 $0 \le f_{j,i} < 1$이므로 $0 \le m f_{j,i} < m$이고, 바닥 함수의 (1)에 의해 $c_{j,i}$는 $0 \le c_{j,i} \le m - 1$인 정수이다. $j$에 길이 $n$인 열 $(c_{j,1}, \dots, c_{j,n})$을 대응시키자. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $\{0, \dots, m - 1\}$의 원소의 길이 $n$인 열은 $m^n = M$개이고, $j$는 $M + 1$개이다. [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 $0 \le j < j' \le M$이고 모든 $i$에서 $c_{j,i} = c_{j',i}$인 $j$, $j'$이 있다.

이때 $c_{j,i} \le m f_{j,i} < c_{j,i} + 1$이고 $c_{j,i} \le m f_{j',i} < c_{j,i} + 1$이므로 $|f_{j',i} - f_{j,i}| < \frac{1}{m}$이다. $t = j' - j$로 두면 $1 \le t \le M$이고,
$$
\begin{aligned}
z_i &= \lfloor j' g_i \rfloor - \lfloor j g_i \rfloor, \\
\omega &= \sum_{i=1}^{n} \iota(z_i)\,w_i
\end{aligned}
$$
로 두면 $z_i$는 정수이므로 $\omega \in \mathcal{O}_K$이다. $t g_i - z_i = f_{j',i} - f_{j,i}$이므로
$$
\iota(t)\gamma - \omega = \sum_{i=1}^{n} \iota(f_{j',i} - f_{j,i})\,w_i
$$
이다. $X = \frac{1}{m}$로 (1)을 쓰면
$$
\begin{aligned}
|\operatorname{Nm}_K(\iota(t)\gamma - \omega)| &\le C \cdot \frac{1}{m^n} \\
&< 1
\end{aligned}
$$
이다. 마지막 부등식은 $C < m^n$이다.

**(3)** $\gamma = \alpha\beta^{-1} \in K$에 (2)를 써서 $t$와 $\omega$를 얻자. $\iota(t)\alpha - \omega\beta = (\iota(t)\gamma - \omega)\beta$이므로 수체의 노름과 대각합의 (2)의 (i)에 의해
$$
\begin{aligned}
&|\operatorname{Nm}_K(\iota(t)\alpha - \omega\beta)| \\
&\quad = |\operatorname{Nm}_K(\iota(t)\gamma - \omega)|\,|\operatorname{Nm}_K(\beta)|
\end{aligned}
$$
이다. $\beta \ne 0$이므로 같은 항목의 (3)에 의해 $|\operatorname{Nm}_K(\beta)| > 0$이고, 앞의 인수가 $1$보다 작으므로 (3)을 얻는다.
:::

## 예시와 반례

:::example[가우스 정수와 세제곱근 2 에서의 상수]
$K = \iota(\mathbb{Q})(i)$이고 정수 기저가 $1, i$이면 두 매장에서 $|\sigma(1)| + |\sigma(i)| = 2$이므로 $C = 4$입니다. $2^2 = 4$는 $C$보다 크지 않으므로 $m = 3$이고 $M = 9$입니다.

$\gamma = \iota(\sqrt[3]{2})$이고 $K = \iota(\mathbb{Q})(\gamma)$이면 $1, \gamma, \gamma^2$은 정수 기저입니다([[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (3)). $\gamma$의 매장의 값은 절댓값이 모두 $\sqrt[3]{2}$이므로 $C = (1 + \sqrt[3]{2} + \sqrt[3]{4})^3$이고, 이것은 약 $56.9$입니다. $3^3 = 27$, $4^3 = 64$이므로 $m = 4$, $M = 64$입니다.
:::

:::example[두 배를 해야 가까워지는 원소]
$K = \iota(\mathbb{Q})(\sqrt{-5})$에서 $\gamma = \frac{1 + \sqrt{-5}}{2}$를 봅시다. 정수환의 원소는 $\omega = a + b\sqrt{-5}$($a, b \in \mathbb{Z}$)이고
$$
\begin{aligned}
&\operatorname{Nm}_K(\gamma - \omega) \\
&\quad = \frac{(1 - 2a)^2 + 5(1 - 2b)^2}{4}
\end{aligned}
$$
입니다. $1 - 2a$와 $1 - 2b$는 홀수이므로 이 값은 $\frac{6}{4}$ 이상입니다. 따라서 $t = 1$로는 (2)를 이룰 수 없습니다. $t = 2$이면 $2\gamma = 1 + \sqrt{-5}$가 정수환의 원소이므로 노름이 $0$인 차를 얻습니다. 정수 기저 $1, \sqrt{-5}$로 정한 $M$은 $16$이니, $2$는 그 한계 안에 있습니다.
:::

:::counterexample[노름은 작지만 좌표는 큰 원소]
(1)은 좌표가 작으면 노름이 작다고 말합니다. 거꾸로는 되지 않습니다. $K = \iota(\mathbb{Q})(\sqrt{2})$에서 $\delta = \frac{(1 + \sqrt{2})^4}{2} = \frac{17}{2} + 6\sqrt{2}$의 노름은 $\frac{17^2 - 2 \cdot 12^2}{4} = \frac{1}{4}$이지만 좌표는 $\frac{17}{2}$과 $6$입니다. (2)가 말하는 "가깝다"도 노름의 뜻이고, $\iota(t)\gamma$와 $\omega$의 차의 절댓값이 $1$보다 작다는 뜻이 아닙니다. 다만 위의 증명이 찾은 $\omega$는 좌표까지 가깝습니다.
:::

## 확인 질문

:::check[차수가 1 이면 C, m, M 은 얼마일까요?]
$K = \iota(\mathbb{Q})$의 정수 기저는 $1$이거나 $-1$이고 매장은 하나이므로 $C = 1$입니다. $1^1 > 1$이 아니므로 $m = 2$, $M = 2$입니다. 이 경우에는 $t = 1$로 충분합니다. 유리수마다 거리가 $\frac{1}{2}$ 이하인 정수가 있기 때문입니다. 보조정리의 $M$은 언제나 통하는 한계이지, 필요한 가장 작은 한계라는 뜻은 아닙니다.
:::

:::check[증명에서 배수를 0 배부터 M 배까지 M + 1 개 잡은 까닭은 무엇일까요?]
칸이 $m^n = M$개이므로, 같은 칸에 드는 두 배수가 있다고 말하려면 배수가 적어도 $M + 1$개 있어야 합니다. 그 두 배수의 번호의 차가 $t$이고, 번호가 $0$부터 $M$까지이므로 $1 \le t \le M$이 됩니다.
:::

:::check[(3)에서 왼쪽의 노름이 0 이 될 수 있을까요?]
될 수 있습니다. 그때 $\iota(t)\alpha = \omega\beta$이고, $\beta$가 $\iota(t)\alpha$를 나눕니다. 정수의 나눗셈에서 나머지가 $0$인 경우와 같습니다. 왼쪽 원소가 $\beta$를 품는 아이디얼에 들고 그 아이디얼에 노름의 절댓값이 $\beta$보다 작은 $0$ 아닌 원소가 없다면, 언제나 이 경우가 됩니다.
:::
