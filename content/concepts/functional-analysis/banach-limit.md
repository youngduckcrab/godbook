---
title: 바나흐 극한
title_en: Banach Limits
aliases: [유계 수열의 일반화된 극한, 이동에 대하여 변하지 않는 평균, 바나흐 극한의 존재, Banach limit, generalized limit, shift-invariant mean]
kind: theorem
field: functional-analysis
msc: ["46A22", "46B45", "40C05", "40J05"]
level: grad
summary: 유계 실수열마다 수를 하나씩 주는 선형범함수 가운데 음이 아닌 수열에 음이 아닌 값을, 상수수열 1 에 1 을 주고 한 칸 미는 것에 변하지 않는 것을 바나흐 극한이라 한다. 이동 평균의 부분선형 범함수에 눌리는 것이 바나흐 극한과 같은 말임을 보이고, 실수 전체를 정렬할 수 있으면 존재한다는 것과 나올 수 있는 값의 범위를 구한다.
requires: [hahn-banach-for-sublinear-functionals, sublinear-functional-and-seminorm, well-orderably-separable-space, fekete-lemma, lp-space-on-a-set, limit-superior-and-inferior, convergence-iff-limsup-equals-liminf, limit-of-sequence, upper-bound-and-supremum, infimum-exists, bounded-linear-operator, linear-maps-over-a-field]
proof: full
sources:
  - ref: karagila-zornian-functional-analysis
    loc: "3.4 An open problem: Banach limits, Definition 41 (pp.18–19), Theorem 42 와 증명 (pp.19–20), Theorem 44 와 증명 (p.20)"
    checked: original
    note: "출처는 하극한과 상극한 사이에 있고 노름이 1 이며 이동에 변하지 않는 연속인 선형범함수로 정한다. (2)와 (4)에 의해 이 항목의 정의와 같은 것을 가리킨다. 출처는 소 아이디얼 정리에서 얻은 두 값 측도와 평균을 써서 존재를 증명하고, 이 항목은 이동 평균의 부분선형 범함수에 눌린 연장을 쓴다. (−1)의 거듭제곱의 수열은 p.19 에 있고 예시 '주기수열'의 끝의 수열과 같은 대상이다. Theorem 44 는 의존 선택 아래에서 바나흐 극한이 있으면 베어 성질이 없는 실수의 집합이 있다고 적는다. 그 증명은 바나흐 극한이 합이 수렴하는 수열에서 오지 않는다는 것을 쓴다((4)의 (ii))."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라는 $\mathbb{R}$이고, $\ell^\infty(\mathbb{N})$은 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 것, 곧 유계인 실수열 전체의 노름공간이다. 노름을 $\lVert x \rVert_\infty$로 쓴다. 모든 항이 $1$인 수열을 $\mathbf{1}$이라 하고, $x = (x_n) \in \ell^\infty(\mathbb{N})$의 항을 한 칸씩 당긴 수열을 $Sx$, 곧 $(Sx)_n = x_{n+1}$이라 한다. 부분선형 범함수는 [[sublinear-functional-and-seminorm|부분선형 범함수와 반노름]], 상극한과 하극한은 [[limit-superior-and-inferior|상극한과 하극한]]의 것이다.

**바나흐 극한.** 선형범함수 $L : \ell^\infty(\mathbb{N}) \to \mathbb{R}$가 **바나흐 극한**(Banach limit)인 것은 정확히 다음이 성립할 때이다.
- (i) 모든 $n$에서 $x_n \ge 0$인 $x$마다 $L(x) \ge 0$이다.
- (ii) $L(\mathbf{1}) = 1$이다.
- (iii) 모든 $x \in \ell^\infty(\mathbb{N})$에서 $L(Sx) = L(x)$이다.

**이동 평균.** $x \in \ell^\infty(\mathbb{N})$과 자연수 $n$, $k$에 대하여
$$
\begin{aligned}
&A_{n,k}(x) = \frac{1}{n} \sum_{j=0}^{n-1} x_{k+j}, \\
&p_n(x) = \sup_{k \in \mathbb{N}} A_{n,k}(x), \\
&p(x) = \inf_{n \in \mathbb{N}} p_n(x)
\end{aligned}
$$
로 둔다. $|A_{n,k}(x)| \le \lVert x \rVert_\infty$이므로 이 상한과 하한은 실수이다. 다음이 성립한다.

1. (이동 평균의 범함수) $p$는 부분선형 범함수이고 $p(x) = \lim_{n \to \infty} p_n(x)$이다. 모든 $x \in \ell^\infty(\mathbb{N})$에서
   $$
   \begin{gathered}
   -\lVert x \rVert_\infty \le p(x), \\
   p(x) \le \limsup_{n \to \infty} x_n, \\
   p(x - Sx) \le 0, \\
   p(Sx - x) \le 0, \\
   p(Sx) = p(x)
   \end{gathered}
   $$
   이다.
2. (눌리는 것과 같은 말) 선형범함수 $L : \ell^\infty(\mathbb{N}) \to \mathbb{R}$가 바나흐 극한인 것은 정확히 모든 $x$에서 $L(x) \le p(x)$일 때이다.
3. (존재와 나올 수 있는 값) $\ell^\infty(\mathbb{N})$이 [[well-orderably-separable-space|정렬 가분]]이면, 예를 들어 $\mathbb{R}$을 정렬할 수 있으면, 바나흐 극한이 있고 $x \in \ell^\infty(\mathbb{N})$마다
   $$
   \begin{aligned}
   &\{L(x) : L \text{은 바나흐 극한}\} \\
   &\quad = [-p(-x), p(x)]
   \end{aligned}
   $$
   이다.
4. (성질) $L$이 바나흐 극한이라 하자.
   - (i) 모든 $x$에서 $\liminf_{n \to \infty} x_n \le L(x) \le \limsup_{n \to \infty} x_n$이다. $(x_n)$이 수렴하면 $L(x) = \lim_{n \to \infty} x_n$이다. $L$은 유계이고 $\lVert L \rVert_{\mathrm{op}} = 1$이다.
   - (ii) 모든 $x$에서 $L(x) = \sum_{n \in \mathbb{N}} x_n y_n$인 $y \in \ell^1(\mathbb{N})$은 없다.
   - (iii) $L$은 곱을 지키지 않는다. $u_n$이 $n$이 홀수일 때 $1$, 짝수일 때 $0$이면 $L(u) = \frac{1}{2}$이고, 항마다의 곱 $u \cdot Su$는 영수열이므로 $L(u \cdot Su) = 0 \ne L(u)\,L(Su)$이다.
5. (값이 하나로 정해지는 수열) $x \in \ell^\infty(\mathbb{N})$이고 $s$가 실수일 때, $-p(-x) = p(x) = s$인 것은 정확히 $n$이 커질 때 $\sup_{k \in \mathbb{N}} |A_{n,k}(x) - s|$가 $0$으로 수렴할 때이다. 이때 모든 바나흐 극한 $L$에서 $L(x) = s$이다. 거꾸로 $\ell^\infty(\mathbb{N})$이 정렬 가분이고 모든 바나흐 극한 $L$에서 $L(x) = s$이면 $-p(-x) = p(x) = s$이다.
:::

:::english
The scalars are $\mathbb{R}$, and $\ell^\infty(\mathbb{N})$ is the normed space of all bounded real sequences, with norm $\lVert x \rVert_\infty$. Let $\mathbf{1}$ be the sequence all of whose terms are $1$, and for $x = (x_n) \in \ell^\infty(\mathbb{N})$ let $Sx$ be the shifted sequence $(Sx)_n = x_{n+1}$. Sublinear functionals and limits superior and inferior are as in their entries.

**Banach limits.** A linear functional $L : \ell^\infty(\mathbb{N}) \to \mathbb{R}$ is a **Banach limit** exactly when the following hold.
- (i) $L(x) \ge 0$ for every $x$ with $x_n \ge 0$ for all $n$.
- (ii) $L(\mathbf{1}) = 1$.
- (iii) $L(Sx) = L(x)$ for all $x \in \ell^\infty(\mathbb{N})$.

**Moving averages.** For $x \in \ell^\infty(\mathbb{N})$ and natural numbers $n$, $k$ put
$$
\begin{aligned}
&A_{n,k}(x) = \frac{1}{n} \sum_{j=0}^{n-1} x_{k+j}, \\
&p_n(x) = \sup_{k \in \mathbb{N}} A_{n,k}(x), \\
&p(x) = \inf_{n \in \mathbb{N}} p_n(x).
\end{aligned}
$$
Since $|A_{n,k}(x)| \le \lVert x \rVert_\infty$, this supremum and this infimum are real numbers. The following hold.

1. (The functional of moving averages) $p$ is a sublinear functional and $p(x) = \lim_{n \to \infty} p_n(x)$. For all $x \in \ell^\infty(\mathbb{N})$,
   $$
   \begin{gathered}
   -\lVert x \rVert_\infty \le p(x), \\
   p(x) \le \limsup_{n \to \infty} x_n, \\
   p(x - Sx) \le 0, \\
   p(Sx - x) \le 0, \\
   p(Sx) = p(x).
   \end{gathered}
   $$
2. (Equivalence with domination) A linear functional $L : \ell^\infty(\mathbb{N}) \to \mathbb{R}$ is a Banach limit exactly when $L(x) \le p(x)$ for all $x$.
3. (Existence and possible values) If $\ell^\infty(\mathbb{N})$ is well-orderably separable, for example if $\mathbb{R}$ is well-orderable, then Banach limits exist, and for each $x \in \ell^\infty(\mathbb{N})$
   $$
   \begin{aligned}
   &\{L(x) : L \text{ is a Banach limit}\} \\
   &\quad = [-p(-x), p(x)].
   \end{aligned}
   $$
4. (Properties) Let $L$ be a Banach limit.
   - (i) $\liminf_{n \to \infty} x_n \le L(x) \le \limsup_{n \to \infty} x_n$ for all $x$. If $(x_n)$ converges, then $L(x) = \lim_{n \to \infty} x_n$. $L$ is bounded and $\lVert L \rVert_{\mathrm{op}} = 1$.
   - (ii) There is no $y \in \ell^1(\mathbb{N})$ with $L(x) = \sum_{n \in \mathbb{N}} x_n y_n$ for all $x$.
   - (iii) $L$ does not preserve products. If $u_n$ is $1$ for odd $n$ and $0$ for even $n$, then $L(u) = \frac{1}{2}$, while the termwise product $u \cdot Su$ is the zero sequence, so $L(u \cdot Su) = 0 \ne L(u)\,L(Su)$.
5. (Sequences with a single value) For $x \in \ell^\infty(\mathbb{N})$ and a real number $s$, $-p(-x) = p(x) = s$ exactly when $\sup_{k \in \mathbb{N}} |A_{n,k}(x) - s|$ converges to $0$ as $n$ grows. In this case $L(x) = s$ for every Banach limit $L$. Conversely, if $\ell^\infty(\mathbb{N})$ is well-orderably separable and $L(x) = s$ for every Banach limit $L$, then $-p(-x) = p(x) = s$.
:::

## 직관

수열 $0, 1, 0, 1, \dots$은 수렴하지 않지만, 누가 "굳이 하나를 대라"고 하면 $\frac{1}{2}$이라고 답하고 싶습니다. 상극한이나 하극한은 모든 유계 수열에 값을 주지만 덧셈을 지키지 않습니다. 모든 유계 수열에 값을 주면서 덧셈을 지키는 극한이 있는지가 이 항목의 물음입니다.

(iii)은 수열의 앞부분이 값에 영향을 주지 않는다는 뜻입니다. 한 칸 민 것과 값이 같으면 두 칸, 세 칸 민 것과도 같고, 그래서 이들의 평균과도 같습니다. 이 평균의 수열에서 $k$번째 항이 $A_{n,k}(x)$입니다. $L$은 음이 아닌 수열에 음이 아닌 값을 주므로 이 항들의 상한 $p_n(x)$를 넘을 수 없습니다. 긴 창으로 볼수록 평균은 고르게 되고, $p(x)$는 창을 한없이 늘렸을 때에도 남는 가장 큰 평균입니다. $-p(-x)$는 가장 작은 평균입니다.

(2)는 바나흐 극한의 세 조건이 부등식 하나와 같다고 말합니다. 그래서 존재를 묻는 것이 눌린 연장을 묻는 것으로 바뀝니다. 영부분공간에서 시작해도 되므로, 연장할 공간 $\ell^\infty(\mathbb{N})$이 정렬 가분인지만 남습니다. 이 공간은 가분이 아니므로 (3)에서는 정렬 가분을 따로 가정합니다.

## 증명

:::idea
세 조건을 부등식 $L \le p$ 하나로 바꾸고, 부분선형 범함수에 눌린 연장을 영부분공간에서 시작한다.
:::

:::hint
$L$이 바나흐 극한이면 $L(x)$는 $x, Sx, \dots, S^{n-1}x$의 평균에서의 값과 같다. 그 평균의 모든 항은 얼마 이하인가?
:::

:::proof
**(1).** $a_n = n\,p_n(x)$로 두면
$$
\begin{aligned}
\sum_{j=0}^{m+n-1} x_{k+j} &= \sum_{j=0}^{m-1} x_{k+j} + \sum_{j=0}^{n-1} x_{k+m+j} \\
&\le a_m + a_n
\end{aligned}
$$
이므로 $a_{m+n} \le a_m + a_n$이고 $\frac{a_n}{n} = p_n(x) \ge -\lVert x \rVert_\infty$이다. [[fekete-lemma|페케테의 보조정리]]의 (2)에 의해 $(p_n(x))$는 하한 $p(x)$로 수렴한다.

*부분선형.* $A_{n,k}$가 선형이므로 $p_n(x + y) \le p_n(x) + p_n(y)$이고, $t \ge 0$이면 $p_n(tx) = t\,p_n(x)$이다. $n$에 대하여 극한을 잡는다.

*상극한.* $p(x) \ge -\lVert x \rVert_\infty$는 이미 보았다. $s > \limsup_{n \to \infty} x_n$이면 $i \ge K$인 모든 $i$에서 $x_i \le s$인 자연수 $K$가 있다. $A_{n,k}(x)$에 나오는 항 가운데 번호가 $K$보다 작은 것은 $K$개보다 적고 그런 항도 $s + (\lVert x \rVert_\infty + |s|)$ 이하이므로, 모든 $k$에서
$$
A_{n,k}(x) \le s + \frac{K\,(\lVert x \rVert_\infty + |s|)}{n}
$$
이다. 따라서 $p(x) = \lim_{n \to \infty} p_n(x) \le s$이고, $s$는 상극한보다 큰 임의의 실수이다.

*이동.* $A_{n,k}(x - Sx) = \frac{1}{n}(x_k - x_{k+n})$의 절댓값은 $\frac{2}{n}\lVert x \rVert_\infty$ 이하이므로 $p(x - Sx) \le 0$이고 $p(Sx - x) \le 0$이다. 따라서 $p(Sx) \le p(x) + p(Sx - x) \le p(x)$이고 $p(x) \le p(Sx) + p(x - Sx) \le p(Sx)$이다.

**(2).** 모든 $x$에서 $L(x) \le p(x)$라 하자. 모든 $n$에서 $x_n \ge 0$이면 $-L(x) = L(-x) \le p(-x) \le \limsup_{n \to \infty} (-x_n) \le 0$이다. $p(\mathbf{1}) = 1$, $p(-\mathbf{1}) = -1$이므로 $L(\mathbf{1}) \le 1$이고 $-L(\mathbf{1}) \le -1$이다. $L(x - Sx) \le 0$이고 $L(Sx - x) \le 0$이므로 $L(Sx) = L(x)$이다.

거꾸로 $L$이 바나흐 극한이라 하자. 자연수 $n$에 대하여 $y = \frac{1}{n}\sum_{j=0}^{n-1} S^j x$로 두면 $y_k = A_{n,k}(x) \le p_n(x)$이므로 $p_n(x)\mathbf{1} - y$의 항은 모두 $0$ 이상이고 $L(y) \le p_n(x)$이다. (iii)에 의해 $L(y) = L(x)$이므로 $L(x) \le p_n(x)$이다. $n$에 대하여 하한을 잡으면 $L(x) \le p(x)$이다.

**(3).** $\mathbb{R}$을 정렬할 수 있으면 정렬 가분 공간의 (7)에 의해 $\ell^\infty(\mathbb{N})$이 정렬 가분이다. (1)에 의해 $p(x) \le \limsup_{n \to \infty} x_n \le \lVert x \rVert_\infty$이다. [[hahn-banach-for-sublinear-functionals|부분선형 범함수에 눌린 연장]]의 (4)와 (5)를 $V = \ell^\infty(\mathbb{N})$, $M = \{0_V\}$, $c = 1$로 쓰면 $p$에 눌리는 선형범함수가 있고 $x$에서의 값 전체가 $[-p(-x), p(x)]$이다. (2)에 의해 그 범함수들이 바로 바나흐 극한이다.

**(4).** (i) (2)와 (1)에 의해 $L(x) \le p(x) \le \limsup_{n \to \infty} x_n$이다. 이것을 $-x$에 쓰면 $L(x) \ge \liminf_{n \to \infty} x_n$이다. 수렴하는 수열에서는 두 수가 극한과 같다([[convergence-iff-limsup-equals-liminf|수렴과 상극한·하극한]]의 (1)). $|L(x)| \le \lVert x \rVert_\infty$이므로 $L$은 유계이고 $\lVert L \rVert_{\mathrm{op}} \le 1$이며, $L(\mathbf{1}) = 1$이므로 등호가 성립한다.

(ii) 그런 $y$가 있다고 하자. 한 항만 $1$이고 나머지가 $0$인 수열은 $0$으로 수렴하므로 (i)에 의해 그 값은 $0$이고, 따라서 모든 $n$에서 $y_n = 0$이다. 그러면 $L(\mathbf{1}) = 0$이 되어 모순이다.

(iii) $u + Su = \mathbf{1}$이고 $L(Su) = L(u)$이므로 $2L(u) = 1$이다. $L(u)\,L(Su) = \frac{1}{4}$이다.

**(5).** $q_n(x) = \inf_{k \in \mathbb{N}} A_{n,k}(x) = -p_n(-x)$로 두면 $(q_n(x))$는 $-p(-x)$로 수렴하고 $q_n(x) \le p_n(x)$이며
$$
\begin{aligned}
&\sup_{k \in \mathbb{N}} |A_{n,k}(x) - s| \\
&\quad = \max\{p_n(x) - s,\ s - q_n(x)\}
\end{aligned}
$$
이다. 오른쪽이 $0$으로 수렴하는 것은 정확히 $p_n(x) - s$와 $s - q_n(x)$가 모두 $0$으로 수렴할 때이다. 실제로 두 수의 합은 $p_n(x) - q_n(x) \ge 0$이므로 하나가 음수이면 그 절댓값은 다른 하나 이하이다. 따라서 이것은 $p(x) = s = -p(-x)$와 같은 말이다.

$L$이 바나흐 극한이면 (2)를 $x$와 $-x$에 써서 $-p(-x) \le L(x) \le p(x)$이므로 이때 $L(x) = s$이다. 거꾸로 $\ell^\infty(\mathbb{N})$이 정렬 가분이고 모든 $L(x)$가 $s$이면 (3)에 의해 $[-p(-x), p(x)] = \{s\}$이다.
:::

## 예시와 반례

:::example[주기수열]
$x_{n+m} = x_n$이 모든 $n$에서 성립하는 자연수 $m$이 있으면, 이어지는 $m$개의 항의 평균은 어디서 시작하든 같은 수 $s = \frac{1}{m}(x_1 + \cdots + x_m)$입니다. $A_{n,k}(x)$는 $n$이 커질 때 $k$에 대하여 고르게 $s$로 가므로 모든 바나흐 극한의 값이 $s$입니다. $x_n = (-1)^n$이면 $s = 0$입니다.
:::

:::example[바나흐 극한마다 값이 다를 수 있는 수열]
$x$가 $0$과 $1$로만 되어 있고, $0$이 잇달아 나오는 토막과 $1$이 잇달아 나오는 토막이 한없이 길어진다고 합시다. 이를테면 $1$개의 $0$, $1$개의 $1$, $2$개의 $0$, $2$개의 $1$, $3$개의 $0$, $3$개의 $1$로 이어지는 수열입니다. 창의 길이 $n$이 얼마이든 $1$로만 채워진 창과 $0$으로만 채워진 창이 있으므로 $p(x) = 1$, $-p(-x) = 0$입니다. $\ell^\infty(\mathbb{N})$이 정렬 가분이면 (3)에 의해 $[0, 1]$의 모든 수가 어떤 바나흐 극한의 값입니다.
:::

:::counterexample[상극한은 바나흐 극한이 아니다]
$x$에 $\limsup_{n \to \infty} x_n$을 주는 함수는 (i)–(iii)을 만족하지만 선형이 아닙니다. (4)의 (iii)의 $u$에서 $u$와 $Su$의 상극한은 둘 다 $1$인데 $u + Su = \mathbf{1}$의 상극한도 $1$이기 때문입니다. 바나흐 극한의 정의에서 선형이라는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$x$의 처음 백 개의 항을 마음대로 바꾸면 바나흐 극한 $L(x)$가 바뀌는가?]
바뀌지 않습니다. 바꾼 수열과 원래 수열의 차는 유한 개의 항만 $0$이 아니므로 $0$으로 수렴하고, (4)의 (i)에 의해 그 값이 $0$입니다.
:::

:::check[(1)의 $p(x) \le \limsup_{n \to \infty} x_n$에서 부등호가 등호가 아닐 수 있는가?]
그렇습니다. $u = (1, 0, 1, 0, \dots)$이면 상극한은 $1$이고 $p(u) = \frac{1}{2}$입니다. 상극한은 가장 큰 쪽의 항들만 보지만 $p$는 이어진 항들의 평균을 봅니다.
:::
