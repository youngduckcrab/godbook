---
title: 유일 에르고딕인 사상과 아닌 사상
title_en: Examples of Uniquely Ergodic Maps
aliases: [무리수 회전의 유일 에르고딕성, 유일 에르고딕의 예, unique ergodicity of irrational rotations, the circle doubling map is not uniquely ergodic]
kind: theorem
field: dynamical-systems
msc: ["37A25", "37E10", "37B10"]
level: undergrad
summary: "원의 회전이 유일 에르고딕인 것은 정확히 무리수만큼 돌릴 때이고, 이때 모든 연속함수의 시간 평균이 적분으로 고르게 수렴함을 증명한다. 원에서 b 제곱하는 사상과 글자가 둘 이상인 이동 사상에는 서로 다른 불변 평균이 있다."
requires: [uniquely-ergodic-map, mixing-map, ergodicity-of-circle-rotation, circle-rotation, circle-from-interval, unit-circle-parametrization, measure-preserving-map, measure-preserving-map-examples, algebra-of-intervals-in-unit-interval, simple-functions-on-a-set-algebra, multiplication-by-b-is-mixing, continuity-of-complex-operations, composition-of-continuous-maps, continuous-on-closed-interval-is-uniformly-continuous, continuous-implies-integrable, linearity-of-the-integral, monotonicity-of-the-integral, additivity-of-the-integral, uniform-riemann-sums, space-of-infinite-sequences-of-letters, shift-map, rational-and-irrational-numbers, archimedean-property]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: "9.1절 Theorem 9.2 (pp.50–51), Corollary 9.3 (pp.51–52), 8.1.2소절 Theorem 8.3 (p.46), 4.3절 Bernoulli shifts (pp.16–17)"
    checked: original
    note: "출처는 불변인 확률측도의 푸리에 계수가 0번째 말고는 모두 0 임을 보여 무리수 회전이 유일 에르고딕임을 증명한다. (1)은 이것을 불변 평균으로 말한 것이고, 증명은 푸리에 계수 대신 구간에서의 고른 수렴에서 출발한다. Theorem 9.2 는 콤팩트 가환군의 평행이동에서 조밀한 궤도가 있는 것, 모든 궤도가 조밀한 것, 유일 에르고딕인 것, 하르 측도가 에르고딕인 것이 서로 같다는 정리이고, 원에서는 (1)의 (ii)와 이어진다. Theorem 8.3 은 (2)의 사상을 구간에서 본 것이 르베그 측도로 에르고딕이라는 정리이다. 4.3절은 시프트에 주기 궤도가 무한히 많고 베르누이 확률이라는 불변 확률도 있다고 적는다. (3)은 주기 궤도 가운데 고정점 둘을 쓴다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 C, 2배 사상에 관한 문장 (p.232)"
    checked: original
    note: "원에서 z 를 z² 으로 보내는 사상에 불변인 확률측도 전체가, 에르고딕인 것들이 조밀하게 들어 있는 심플렉스를 이룬다고 증명 없이 적는다. (2)에서 b = 2 일 때와 같은 사상이고, 불변인 것이 하나가 아니라는 이야기이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$C(X)$와 고른 노름, 불변 평균, 유일 에르고딕은 [[uniquely-ergodic-map|유일 에르고딕 사상]], 시간 평균 $\operatorname{Av}_n f$는 [[measure-preserving-map|보측변환]]의 것이다. 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]], 함수 $e : \mathbb{R} \to \mathbb{T}$, $e(t) = \exp(2\pi i t)$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]], 회전 $\operatorname{rot}_\alpha$는 [[circle-rotation|원의 회전]]의 것이다. $\mathbb{T}$는 거리 $|z - w|$로 콤팩트 거리공간이다. 글자의 무한 열의 공간 $E = \{1, \dots, N\}^{\mathbb{N}}$은 [[space-of-infinite-sequences-of-letters|글자 1, …, N 의 무한 열의 공간]], 이동 사상 $\operatorname{shift}$와 글자 $j$만 되풀이되는 열 $j^\infty$는 [[shift-map|이동 사상]]의 것이다. $f \in C(\mathbb{T})$이면
$$
I(f) = \int_0^1 f(e(x))\,dx
$$
로 둔다. 적분하는 함수는 연속이므로([[composition-of-continuous-maps|연속함수의 합성]]의 (1)) 이 값이 정해진다([[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)). 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다.

1. (원의 회전) $\alpha$가 실수라 하자.
   - (i) $\alpha$가 무리수이면 모든 $f \in C(\mathbb{T})$에서 $\operatorname{rot}_\alpha$에 대한 $\lVert \operatorname{Av}_n f - I(f) \rVert_\infty$가 $0$으로 수렴한다. 따라서 $\operatorname{rot}_\alpha$는 유일 에르고딕이고 하나뿐인 불변 평균은 $I$이다.
   - (ii) $\operatorname{rot}_\alpha$가 유일 에르고딕인 것은 정확히 $\alpha$가 무리수일 때이다.
2. (원에서 $b$제곱하기) $b$가 자연수이고 $z \in \mathbb{T}$에서의 값이 $z^b$인 함수를 $S_b : \mathbb{T} \to \mathbb{T}$라 하자. $S_b$는 연속이고 모든 $x \in [0, 1)$에서 $S_b(e(x)) = e(T_b(x))$이다. $T_b$는 [[measure-preserving-map-examples|보측변환의 예]]의 $b$배 사상이다. $I$와, $f$에 $f(1)$을 대응시키는 함수는 $S_b$의 서로 다른 불변 평균이다. 따라서 $S_b$는 유일 에르고딕이 아니다.
3. (이동 사상) $\operatorname{shift} : E \to E$가 유일 에르고딕인 것은 정확히 $N = 1$일 때이다. $N \ge 2$이면 $f$에 $f(1^\infty)$를 대응시키는 함수와 $f(2^\infty)$를 대응시키는 함수가 서로 다른 불변 평균이다.
:::

:::english
$C(X)$ with the uniform norm, invariant means, uniquely ergodic maps and the time averages $\operatorname{Av}_n f$ are as defined earlier on this site. So are the circle $\mathbb{T}$, the function $e : \mathbb{R} \to \mathbb{T}$, $e(t) = \exp(2\pi i t)$, and the rotation $\operatorname{rot}_\alpha$. With the metric $|z - w|$, $\mathbb{T}$ is a compact metric space. The space $E = \{1, \dots, N\}^{\mathbb{N}}$ of infinite sequences of letters, the shift map $\operatorname{shift}$ and the sequence $j^\infty$ that repeats the single letter $j$ are as defined earlier. For $f \in C(\mathbb{T})$ put
$$
I(f) = \int_0^1 f(e(x))\,dx.
$$
The integrand is continuous, so this value is defined.

1. (Rotations of the circle) Let $\alpha$ be a real number.
   - (i) If $\alpha$ is irrational, then for every $f \in C(\mathbb{T})$ the numbers $\lVert \operatorname{Av}_n f - I(f) \rVert_\infty$, taken for $\operatorname{rot}_\alpha$, converge to $0$. Hence $\operatorname{rot}_\alpha$ is **uniquely ergodic** and its only invariant mean is $I$.
   - (ii) $\operatorname{rot}_\alpha$ is uniquely ergodic if and only if $\alpha$ is irrational.
2. (Taking $b$th powers on the circle) Let $b$ be a natural number and let $S_b : \mathbb{T} \to \mathbb{T}$ be the function whose value at $z \in \mathbb{T}$ is $z^b$. Then $S_b$ is continuous, and $S_b(e(x)) = e(T_b(x))$ for every $x \in [0, 1)$, where $T_b$ is the times $b$ map. The function $I$ and the function sending $f$ to $f(1)$ are different invariant means of $S_b$. Hence $S_b$ is not uniquely ergodic.
3. (The shift map) The map $\operatorname{shift} : E \to E$ is uniquely ergodic if and only if $N = 1$. If $N \ge 2$, the function sending $f$ to $f(1^\infty)$ and the function sending $f$ to $f(2^\infty)$ are different invariant means.
:::

## 직관

원형 트랙의 자리마다 밝기가 정해져 있고, 밝기는 자리를 조금 옮기면 조금만 바뀐다고 합시다. 무리수만큼씩 걷는 사람은 어디서 출발하든 오래 걸으면 트랙 전체의 평균 밝기를 얻습니다. 몇 걸음이면 충분한지도 출발점과 상관없이 정할 수 있습니다. 구간을 방문하는 비율에서 이미 본 사실을 연속함수로 옮긴 것이 (1)입니다. 연속함수는 짧은 구간마다 거의 상수이므로, 구간마다의 방문 비율에 그 상수를 곱해 더하면 됩니다.

$b$제곱하기와 이동 사상은 사정이 다릅니다. 거의 모든 점은 고르게 돌아다니지만, 제자리에 멈춘 점이 섞여 있습니다. $z = 1$은 몇 제곱을 해도 $1$이고, $1$만 이어지는 열은 한 자리씩 지워도 그대로입니다. 이런 점에서 출발하면 평균은 그 점의 값이고 전체의 평균과 다를 수 있습니다. 잘 뒤섞는 사상에 이런 예외가 있다는 것이 처음에는 이상해 보일 수 있습니다. 섞임은 집합 전체의 움직임에 관한 말이고, 점 하나하나를 묶어 두지는 않습니다.

## 증명

:::idea
(1)은 연속함수를 $\mathcal{I}$-단순함수로 고르게 근사하고 [[ergodicity-of-circle-rotation|회전의 에르고딕성]]의 (1)의 (ii)를 쓴다. 나머지는 제자리로 오는 점이 불변 평균을 준다는 것에서 나온다.
:::

:::hint
$f \in C(\mathbb{T})$이면 $f \circ e$는 $[0, 1]$에서 고르게 연속이다. $[0, 1)$을 $M$등분하여 조각마다 왼쪽 끝의 값을 주어라.
:::

:::hint
(2)에서 $I$가 불변이라는 것은 리만 합으로 볼 수 있다. $f(e(bx))$를 $n$등분한 왼쪽 끝에서 더하면 $f \circ e$를 어떤 점들에서 더하게 되는가?
:::

:::proof
$f \in C(\mathbb{T})$이면 $u = f \circ e : \mathbb{R} \to \mathbb{R}$는 연속이고, 모든 실수 $x$와 정수 $k$에서 $u(x + k) = u(x)$이다([[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (i), (ii)). $\mathbb{T}$가 콤팩트인 것은 그 (4)이다.

**(1)** (i) $\alpha$가 무리수이고 $f \in C(\mathbb{T})$, $\varepsilon > 0$이라 하자. $u$는 $[0, 1]$에서 [[continuous-on-closed-interval-is-uniformly-continuous|고르게 연속]]이므로, [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 자연수 $M$이 있어 $x, y \in [0, 1]$이고 $|x - y| \le \tfrac{1}{M}$이면 $|u(x) - u(y)| < \varepsilon$이다. $0 \le j < M$인 정수 $j$마다 $\bigl[\tfrac{j}{M}, \tfrac{j+1}{M}\bigr)$에서 값이 $u(\tfrac{j}{M})$인 함수 $h : [0, 1) \to \mathbb{R}$는 [[algebra-of-intervals-in-unit-interval|구간들의 집합대수]] $\mathcal{I}$의 [[simple-functions-on-a-set-algebra|단순함수]]이고, 모든 $x \in [0, 1)$에서 $|u(x) - h(x)| < \varepsilon$이다.

[[measure-preserving-map-examples|보측변환의 예]]의 (1)의 (iv)를 거듭 쓰면 $0$ 이상인 모든 정수 $k$와 $x \in [0, 1)$에서 $\operatorname{rot}_\alpha^k(e(x)) = e(R_\alpha^k(x))$이다. 따라서 $\operatorname{rot}_\alpha$에 대한 $\operatorname{Av}_n f(e(x))$는 $0 \le k < n$에서 $u(R_\alpha^k(x))$를 평균한 것이고, $R_\alpha$에 대한 $\operatorname{Av}_n h(x)$와의 차는 $\varepsilon$보다 작다.

또 조각마다 $u$와 상수 $u(\tfrac{j}{M})$의 차가 $\varepsilon$ 이하이므로, [[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)과 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)에 의해
$$
\begin{aligned}
&\Bigl| \int_0^1 u - \int h\,d\lambda \Bigr| \\
&\quad = \Bigl| \sum_{j=0}^{M-1} \Bigl( \int_{j/M}^{(j+1)/M} u \\
&\qquad\qquad - \tfrac{1}{M}\,u\bigl(\tfrac{j}{M}\bigr) \Bigr) \Bigr| \le \varepsilon
\end{aligned}
$$
이다. [[ergodicity-of-circle-rotation|회전의 에르고딕성]]의 (1)의 (ii)에 의해 자연수 $N'$이 있어 $n \ge N'$이면 모든 $x \in [0, 1)$에서 $|\operatorname{Av}_n h(x) - \int h\,d\lambda| < \varepsilon$이다. 세 어림을 합하면 $n \ge N'$이고 $x \in [0, 1)$일 때 $|\operatorname{Av}_n f(e(x)) - I(f)| < 3\varepsilon$이다. $\mathbb{T}$의 모든 점은 어떤 $x \in [0, 1)$의 $e(x)$이므로 $\lVert \operatorname{Av}_n f - I(f) \rVert_\infty \le 3\varepsilon$이다. 나머지는 [[uniquely-ergodic-map|유일 에르고딕 사상]]의 (2)이다.

(ii) $\alpha$가 유리수이면 $\alpha = \tfrac{p}{q}$인 정수 $p$와 자연수 $q$가 있고, [[circle-rotation|원의 회전]]의 (1)과 (3)에 의해 $\operatorname{rot}_\alpha^q = \operatorname{rot}_p = i_{\mathbb{T}}$이다. $1$의 궤도는 많아야 $q$개의 점이고 $\mathbb{T}$는 무한집합이므로 $1$의 궤도에 들지 않는 $w \in \mathbb{T}$가 있다. 유일 에르고딕 사상의 (4)를 $x = 1$, $y = w$, $d = d' = q$에 쓰면 $\operatorname{rot}_\alpha$는 유일 에르고딕이 아니다. (i)과 합하면 된다.

**(2)** $S_b$는 $\mathbb{T}$를 $\mathbb{T}$로 보내고($|z^b| = |z|^b = 1$) 연속이다([[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)). [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (6)에 의해 $e(x)^b = e(bx)$이고, $bx$와 $T_b(x)$의 차는 정수이므로 $S_b(e(x)) = e(bx) = e(T_b(x))$이다.

$S_b(1) = 1$이므로 유일 에르고딕 사상의 (4)에서 $d = 1$로 두면 $f$에 $f(1)$을 대응시키는 함수는 불변 평균이다. $I$는 [[linearity-of-the-integral|적분의 선형성]]의 (4)와 적분의 단조성의 (4)에 의해 (IM1)–(IM3)을 만족한다. (IM4)를 보자. $f \in C(\mathbb{T})$이고 $u = f \circ e$이면 $I(f \circ S_b) = \int_0^1 u(bx)\,dx$이다. 자연수 $n$에 대하여 $[0, 1]$을 $bn$등분한 왼쪽 끝에서의 [[uniform-riemann-sums|균등 분할의 리만 합]]은
$$
\begin{aligned}
&\frac{1}{bn} \sum_{i=0}^{bn-1} u\Bigl(b \cdot \frac{i}{bn}\Bigr) \\
&\quad = \frac{1}{bn} \sum_{i=0}^{bn-1} u\Bigl(\frac{i}{n}\Bigr) \\
&\quad = \frac{1}{n} \sum_{i=0}^{n-1} u\Bigl(\frac{i}{n}\Bigr)
\end{aligned}
$$
이다. 마지막 등호는 $u(\tfrac{i}{n} + 1) = u(\tfrac{i}{n})$이어서 $i$가 $n$개 지날 때마다 같은 합이 되풀이되기 때문이다. $n$이 커지면 그 항목의 (2)에 의해 첫째 식은 $\int_0^1 u(bx)\,dx$로, 마지막 식은 $\int_0^1 u$로 수렴한다. 따라서 $I(f \circ S_b) = I(f)$이다.

두 평균은 다르다. $f(z) = |z - 1|$이면 $f(1) = 0$이다. $f \circ e$는 연속이고 값이 $0$ 이상이며, $\tfrac{1}{4} \le x \le \tfrac{3}{4}$이면 $\operatorname{Re} e(x) = \cos(2\pi x) \le 0$이므로 $f(e(x)) \ge 1$이다. 따라서 $I(f) \ge \tfrac{1}{2}$이다.

**(3)** $E$는 콤팩트 거리공간이고([[space-of-infinite-sequences-of-letters|글자 1, …, N 의 무한 열의 공간]]의 (5)) $\operatorname{shift}$는 연속이다([[shift-map|이동 사상]]의 (2)). $N = 1$이면 $E$의 점은 하나이고 모든 $f$에서 $\operatorname{Av}_n f$는 상수함수 $f$이므로 유일 에르고딕 사상의 (2)에 의해 유일 에르고딕이다. $N \ge 2$이면 $\operatorname{shift}(1^\infty) = 1^\infty$이고 $\operatorname{shift}(2^\infty) = 2^\infty$이며 두 점은 다르다. 그 (4)에서 $d = d' = 1$로 두면 된다.
:::

## 예시와 반례

:::example[걸으면서 잰 제곱의 평균]
$\alpha = \sqrt{2} - 1$이고 $f(z) = (\operatorname{Re} z)^2$이라 합시다. $f(e(x)) = \cos^2(2\pi x) = \tfrac{1}{2} + \tfrac{1}{2}\cos(4\pi x)$이므로 $I(f) = \tfrac{1}{2}$입니다. (1)에 의해 원 위의 어디서 출발하든 $\cos^2(2\pi(x + k\alpha))$를 $k = 0, 1, \dots, n - 1$에서 평균한 값은 $\tfrac{1}{2}$로 가고, 원하는 만큼 가까워지는 데 몇 걸음이 필요한지를 출발점과 상관없이 정할 수 있습니다. $x = 0$에서 $n = 10$이면 평균은 약 $0.490$, $n = 100$이면 약 $0.505$, $n = 1000$이면 약 $0.5003$입니다.
:::

:::counterexample[제곱하기의 세 출발점]
$S_2(z) = z^2$이고 $f(z) = \operatorname{Re} z$라 합시다. $1$에서 출발하면 제자리이므로 평균은 늘 $1$입니다. $e(\tfrac{1}{3})$에서 출발하면 $e(\tfrac{1}{3})$과 $e(\tfrac{2}{3})$을 번갈아 지나고 두 점의 실수부는 모두 $-\tfrac{1}{2}$이므로 평균은 늘 $-\tfrac{1}{2}$입니다. 한편 $I(f) = \int_0^1 \cos(2\pi x)\,dx = 0$입니다. 세 값이 다르므로 $\operatorname{Av}_n f$는 어떤 상수로도 고르게 수렴하지 않습니다.

$2$배 사상 $T_2$는 길이 $\lambda$에 대하여 섞임이고 에르고딕입니다([[multiplication-by-b-is-mixing|b배 사상은 섞임]]의 (3)). 확률 하나를 정했을 때의 에르고딕은 유일 에르고딕을 뜻하지 않습니다.
:::

## 확인 질문

:::check[섞임이면 유일 에르고딕인가? 유일 에르고딕이면 섞임인가?]
둘 다 아닙니다. $2$배 사상은 길이에 대하여 섞임이지만, 원으로 옮긴 $S_2$는 (2)에 의해 유일 에르고딕이 아닙니다. 무리수만큼의 회전은 (1)에 의해 유일 에르고딕이지만, 구간에서 본 $R_\alpha$는 길이에 대하여 섞임이 아닙니다([[mixing-map|섞임 보측변환]]의 (5)의 (ii)). 섞임은 확률 하나를 정해 놓고 상관이 사라지는지를 묻고, 유일 에르고딕은 평균을 매기는 방법이 몇 가지인지를 묻습니다.
:::

:::check[$z$에 $\overline{z}$를 대응시키는 함수는 $\mathbb{T}$에서 유일 에르고딕인가?]
아닙니다. $\overline{1} = 1$이고 $\overline{-1} = -1$이므로 고정점이 둘입니다. [[uniquely-ergodic-map|유일 에르고딕 사상]]의 (4)에 의해 $f(1)$과 $f(-1)$이 서로 다른 불변 평균입니다. 유일 에르고딕인 사상에는 고정점이 많아야 하나입니다. 하나도 없을 수도 있습니다. 무리수만큼의 회전이 그렇습니다.
:::
