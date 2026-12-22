---
title: 절댓값을 갖는 체의 완비화
title_en: Completion of a Field with an Absolute Value
aliases: [체의 완비화, 절댓값으로 완비인 체, completion of a valued field, complete field]
kind: definition
field: field-theory
msc: ["12J10", "13J10"]
level: undergrad
summary: 절댓값을 갖는 체 K 의 완비화는 완비인 체 L 과 절댓값을 지키는 준동형 j 의 쌍으로, j 의 상이 L 에서 조밀한 것이다. K 의 원소를 자연수로 늘어놓을 수 있으면 거리공간의 완비화 위에 K 의 덧셈과 곱셈과 절댓값이 꼭 한 가지로 넓혀지고, 두 완비화 사이에는 K 를 맞추는 체의 동형이 꼭 하나 있다. 비아르키메데스 절댓값에서는 완비화해도 새 값이 생기지 않는다. 보통 절댓값을 준 유리수체의 완비화는 실수체이다.
requires: [function, function-composition, injective-surjective-bijective, recursion-theorem, square-root-exists, limit-of-sum-and-product, limits-preserve-inequalities, metric-space, sequence-in-a-space, convergence-in-metric-spaces, metric-space-is-hausdorff, limit-unique-in-hausdorff, continuity-preserves-convergence, cauchy-sequence-in-metric-space, complete-metric-space, field, ring-homomorphism, rational-numbers-field, absolute-value-on-a-field, continuity-of-field-operations, non-archimedean-absolute-value, non-archimedean-criterion, p-adic-absolute-value, countably-infinite-set, rationals-are-countable, convergence-of-complex-sequences, metric-completion, existence-of-metric-completion, extension-to-the-completion]
sources:
  - ref: stein-algebraic-number-theory
    loc: "14.2절 Completeness, Definition 14.2.2, Theorem 14.2.3 과 증명, Corollary 14.2.4 와 증명 (p.147–148); 14.2.1절 p-adic Numbers, 첫 문단 (p.148), Definition 14.2.9 (p.150); 20장 Exercises, 연습문제 11 (p.210)"
    checked: original
    note: "출처 Theorem 14.2.3 은 valuation 을 갖는 모든 체 K 를, K 가 조밀하도록 완비인 체 K_v 에 넣을 수 있고 K_v 가 'unique up to a unique isomorphism fixing K' 라고 진술한다. 증명은 K_v 를 코시 수열의 동치류의 집합으로 두고, 체의 연산이 연속이므로 항마다 한 연산이 동치류 위의 연산을 정한다고 적는다. 이 항목은 완비화를 세 조건으로 정의하고, ℕ 에서의 전사가 있는 체로 좁힌 뒤 거리공간의 완비화 위에서 연산을 극한으로 정한다. (2)의 (i)은 출처가 'well-defined' 라고 적은 것에 해당하고, 절댓값을 극한으로 정하는 것은 출처의 증명과 같다. (4)는 Corollary 14.2.4 이다. 출처의 증명은 |a| > 1 인 a 로 b 에 가까운 점을 하나 만든 뒤 그 가까이의 K 의 원소를 잡고, 이 항목은 b 까지의 거리가 |b| 보다 작은 K 의 원소를 바로 잡는다. (5)의 유리수체의 경우는 Definition 14.2.2 앞의 문단에 있다. 14.2.1절은 p진수체 ℚ_p 를 ℚ 의 p진 완비화로 소개하고, Definition 14.2.9 는 N진 거리로 ℚ_N 을 정한다. 연습문제 11 은 1 보다 큰 정수 N 마다 정한 거리로 ℚ 를 완비화한 ℚ_N 에 환의 구조가 있다는 것과 N 이 소수이면 체라는 것을 보이라는 문제이다."
  - ref: semmes-p-adic-numbers
    loc: "p.4, 식 (25)–(28)이 있는 문단; p.5, 식 (32), (33)"
    checked: original
    note: "출처는 유리수의 p진 완비화에 덧셈과 곱셈, 절댓값이 넓혀지고 유리수가 조밀하다고 증명 없이 적는다. 식 (32), (33)은 |x − y|_p < |x|_p 인 유리수 y 를 잡아 |x|_p = |y|_p 를 얻는 것으로, (4)의 (ii)의 증명과 같은 방법이다. 출처는 여기서 |x|_p 가 p 의 정수 거듭제곱이라는 것을 얻는다. (4)의 (ii)의 값의 집합이 같다는 것의 p진 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$K$는 [[field|체]]이고 $|\cdot|$은 $K$ 위의 [[absolute-value-on-a-field|절댓값]]이다. 절댓값이 주어진 체에는 늘 그 절댓값이 정하는 거리와 거리위상을 준다. 완비는 [[complete-metric-space|완비 거리공간]], 조밀은 [[metric-completion|거리공간의 완비화]]에서처럼 거리위상에서의 조밀이고, 거리공간의 완비화 $(Y, e)$와 거리를 보존하는 사상도 [[metric-completion|거리공간의 완비화]]의 것이다. [[ring-homomorphism|환 준동형]]과 환 동형사상은 체에도 그대로 쓴다. 체 $L$ 위의 절댓값 $|\cdot|_L$이 정하는 거리로 $L$이 완비일 때 "$L$은 $|\cdot|_L$로 **완비**이다"라고 한다.

**체의 완비화.** 체 $L$과 $L$ 위의 절댓값 $|\cdot|_L$, 함수 $j : K \to L$에 대하여, 쌍 $(L, j)$가 $(K, |\cdot|)$의 **완비화**(completion)인 것은 정확히 다음 세 조건이 모두 성립할 때이다.

- (i) $L$은 $|\cdot|_L$로 완비이다.
- (ii) $j$는 $j(1) = 1$인 환 준동형이고, 모든 $x \in K$에서 $|j(x)|_L = |x|$이다.
- (iii) 상 $j(K)$는 $L$에서 조밀하다.

쌍 $(L, j)$를 말할 때 $|\cdot|_L$은 함께 주어진 것으로 본다.

다음이 성립한다.

1. (거리공간의 완비화와의 관계) $L$이 절댓값 $|\cdot|_L$이 주어진 체이고 $j : K \to L$이 $j(1) = 1$인 환 준동형이라 하자. $(L, j)$가 $(K, |\cdot|)$의 완비화인 것은 정확히 $(L, j)$가 거리공간 $K$의 완비화일 때이다. 이때 $j$는 단사이다.
2. (연산을 넓히기) $\mathbb{N}$에서 $K$로의 전사가 있고 $(Y, e)$가 거리공간 $K$의 완비화라 하자. $Y$를 체로 만드는 두 연산 $+$, $\cdot$과 그 체 위의 절댓값 $|\cdot|_Y$로서, $e$가 $e(1) = 1$인 환 준동형이고 $|\cdot|_Y$가 정하는 거리가 $d_Y$인 것이 정확히 한 벌 있다. 이것으로 $(Y, e)$는 $(K, |\cdot|)$의 완비화이고, 다음이 성립한다.
   - (i) $y, y' \in Y$라 하자. $K$의 수열 $(w_n)$, $(w'_n)$에 대하여 $(e(w_n))$이 $y$로, $(e(w'_n))$이 $y'$으로 수렴하면, 두 수열을 어떻게 잡았든 $n$번째 항이 $e(w_n + w'_n)$, $e(w_n w'_n)$인 수열은 각각 $y + y'$, $yy'$으로 수렴하고, $n$번째 항이 $|w_n|$인 실수열은 $|y|_Y$로 수렴한다.
   - (ii) $Y$의 $0$은 $e(0)$이고 단위원은 $e(1)$이며, $|y|_Y = d_Y(y, e(0))$이다.
3. (존재와 유일성) $\mathbb{N}$에서 $K$로의 전사가 있다고 하자.
   - (i) $(K, |\cdot|)$는 완비화를 갖는다.
   - (ii) $(L, j)$와 $(L', j')$이 $(K, |\cdot|)$의 완비화이면, $F \circ j = j'$인 연속 사상 $F : L \to L'$이 정확히 하나 있다. 이 $F$는 환 동형사상이고, 모든 $y \in L$에서 $|F(y)|_{L'} = |y|_L$이다.
   - (iii) $K$가 [[countably-infinite-set|가산집합]]이면 $\mathbb{N}$에서 $K$로의 전사가 있다. 특히 $\mathbb{Q}$ 위의 어떤 절댓값에 대해서도 (i)과 (ii)가 성립한다.
4. (비아르키메데스 절댓값) $(L, j)$가 $(K, |\cdot|)$의 완비화라 하자.
   - (i) $|\cdot|_L$이 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]인 것은 정확히 $|\cdot|$이 비아르키메데스 절댓값일 때이다.
   - (ii) $|\cdot|$이 비아르키메데스 절댓값이면, $0$이 아닌 모든 $y \in L$에 대하여 $|j(x) - y|_L < |y|_L$인 $x \in K$가 있고, 그런 모든 $x$에서 $|x| = |y|_L$이다. 따라서
     $$
     \begin{aligned}
     &\{|y|_L : y \in L\} \\
     &\quad = \{|x| : x \in K\}
     \end{aligned}
     $$
     이다.
5. (이미 완비인 체와 실수체)
   - (i) $i_K : K \to K$가 항등함수일 때, $K$가 $|\cdot|$으로 완비인 것은 정확히 $(K, i_K)$가 $(K, |\cdot|)$의 완비화일 때이다. $K$가 완비이고 $\mathbb{N}$에서 $K$로의 전사가 있으면, $(K, |\cdot|)$의 모든 완비화 $(L, j)$에서 $j : K \to L$은 환 동형사상이다.
   - (ii) $\mathbb{R}$에 보통 절댓값을 주고 $\iota : \mathbb{Q} \to \mathbb{R}$를 모든 유리수 $q$에서 $\iota(q) = q$인 함수라 하면, $(\mathbb{R}, \iota)$는 보통 절댓값 $|\cdot|_{\infty}$를 준 [[rational-numbers-field|유리수체]] $\mathbb{Q}$의 완비화이다.
:::

:::english
Let $K$ be a field and $|\cdot|$ an absolute value on $K$. A field with a given absolute value always carries the metric determined by it and the metric topology. Completeness is as in the entry on complete metric spaces, density is density in the metric topology, and completions $(Y, e)$ of metric spaces and distance-preserving maps are as in the entry on completions of metric spaces. Ring homomorphisms and ring isomorphisms are used for fields as they stand. When a field $L$ is complete for the metric determined by an absolute value $|\cdot|_L$ on it, we say that $L$ is **complete** with respect to $|\cdot|_L$.

**Completion of a field.** For a field $L$, an absolute value $|\cdot|_L$ on $L$ and a function $j : K \to L$, the pair $(L, j)$ is a **completion** of $(K, |\cdot|)$ exactly when the following three conditions all hold.

- (i) $L$ is complete with respect to $|\cdot|_L$.
- (ii) $j$ is a ring homomorphism with $j(1) = 1$, and $|j(x)|_L = |x|$ for every $x \in K$.
- (iii) The image $j(K)$ is dense in $L$.

When we speak of a pair $(L, j)$, the absolute value $|\cdot|_L$ is regarded as given along with it.

The following hold.

1. (Relation to completions of metric spaces) Let $L$ be a field with an absolute value $|\cdot|_L$ and let $j : K \to L$ be a ring homomorphism with $j(1) = 1$. Then $(L, j)$ is a completion of $(K, |\cdot|)$ exactly when $(L, j)$ is a completion of the metric space $K$. In this case $j$ is injective.
2. (Extending the operations) Suppose there is a surjection from $\mathbb{N}$ to $K$ and let $(Y, e)$ be a completion of the metric space $K$. There is exactly one choice of two operations $+$, $\cdot$ making $Y$ a field, together with an absolute value $|\cdot|_Y$ on this field, such that $e$ is a ring homomorphism with $e(1) = 1$ and the metric determined by $|\cdot|_Y$ is $d_Y$. With these, $(Y, e)$ is a completion of $(K, |\cdot|)$, and the following hold.
   - (i) If $y, y' \in Y$ and $(w_n)$, $(w'_n)$ are sequences in $K$ such that $(e(w_n))$ converges to $y$ and $(e(w'_n))$ converges to $y'$, then, however the two sequences were taken, the sequences with $n$th terms $e(w_n + w'_n)$ and $e(w_n w'_n)$ converge to $y + y'$ and $yy'$ respectively, and the real sequence with $n$th term $|w_n|$ converges to $|y|_Y$.
   - (ii) The $0$ of $Y$ is $e(0)$, its unity is $e(1)$, and $|y|_Y = d_Y(y, e(0))$.
3. (Existence and uniqueness) Suppose there is a surjection from $\mathbb{N}$ to $K$.
   - (i) $(K, |\cdot|)$ has a completion.
   - (ii) If $(L, j)$ and $(L', j')$ are completions of $(K, |\cdot|)$, there is exactly one continuous map $F : L \to L'$ with $F \circ j = j'$. This $F$ is a ring isomorphism, and $|F(y)|_{L'} = |y|_L$ for every $y \in L$.
   - (iii) If $K$ is a countable set, there is a surjection from $\mathbb{N}$ to $K$. In particular (i) and (ii) hold for every absolute value on $\mathbb{Q}$.
4. (Non-archimedean absolute values) Let $(L, j)$ be a completion of $(K, |\cdot|)$.
   - (i) $|\cdot|_L$ is non-archimedean exactly when $|\cdot|$ is non-archimedean.
   - (ii) If $|\cdot|$ is non-archimedean, then for every nonzero $y \in L$ there is $x \in K$ with $|j(x) - y|_L < |y|_L$, and every such $x$ satisfies $|x| = |y|_L$. Hence
     $$
     \begin{aligned}
     &\{|y|_L : y \in L\} \\
     &\quad = \{|x| : x \in K\}.
     \end{aligned}
     $$
5. (Fields that are already complete, and the real numbers)
   - (i) Let $i_K : K \to K$ be the identity function. Then $K$ is complete with respect to $|\cdot|$ exactly when $(K, i_K)$ is a completion of $(K, |\cdot|)$. If $K$ is complete and there is a surjection from $\mathbb{N}$ to $K$, then for every completion $(L, j)$ of $(K, |\cdot|)$ the map $j : K \to L$ is a ring isomorphism.
   - (ii) Give $\mathbb{R}$ the usual absolute value and let $\iota : \mathbb{Q} \to \mathbb{R}$ be the function with $\iota(q) = q$ for every rational $q$. Then $(\mathbb{R}, \iota)$ is a completion of the field $\mathbb{Q}$ with the usual absolute value $|\cdot|_{\infty}$.
:::

## 직관

거리공간의 구멍을 메우는 방법은 이미 있습니다. 체는 거리만 가진 것이 아니라 덧셈과 곱셈도 가집니다. 그래서 물을 것이 하나 더 생깁니다. 새로 메워진 점끼리도 더하고 곱할 수 있을까요?

방법은 가까운 원래의 원소로 계산하는 것입니다. $\sqrt{2} \cdot \sqrt{3}$을 소수로 어림할 때 $1.4 \times 1.7$, $1.41 \times 1.73$, …을 계산하는 것과 같습니다. 새 점 $y$, $y'$으로 다가가는 $K$의 수열을 하나씩 잡고, 항끼리 곱한 수열이 다가가는 곳을 $yy'$이라 합니다. 다른 수열로 다가가도 같은 곳에 이른다는 것이 (2)의 (i)이고, 이 항목의 증명에서 가장 중요한 단계입니다.

두 수를 조금씩 움직이면 합은 움직인 거리의 합보다 많이 움직이지 않지만, 곱은 그렇지 않습니다. 절댓값이 $1$보다 큰 수를 곱하면 거리가 그만큼 늘어납니다. 그래서 곱셈을 넓힐 때는 립시츠 사상을 넓히는 정리에 기댈 수 없고, 수렴하는 수열이 유계라는 것을 써서 직접 따집니다. 아래의 첫 반례가 이것을 수로 보여 줍니다.

(4)의 (ii)는 비아르키메데스 절댓값의 특징입니다. 새 점 $y$에 $|y|$보다 가까운 원래의 원소는 $y$와 절댓값이 같습니다. 그래서 완비화해도 절댓값의 목록은 늘지 않습니다. 보통 절댓값에서는 그렇지 않습니다.

## 성질의 증명

:::proof
극한은 있으면 하나뿐이다([[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (1)과 [[limit-unique-in-hausdorff]]의 (1)). 이것을 "극한의 유일성"이라 부른다.

**(1)의 증명.** $x, x' \in K$이면 $j(x) - j(x') = j(x - x')$이다. 모든 $x \in K$에서 $|j(x)|_L = |x|$이면 $|j(x) - j(x')|_L = |x - x'|$이므로 $j$는 거리를 보존한다. 거꾸로 $j$가 거리를 보존하면 $j(0) = 0$이므로 $|j(x)|_L = |j(x) - j(0)|_L = |x - 0| = |x|$이다. 따라서 두 정의의 조건 (ii)는 같은 말이고, 조건 (i)과 (iii)은 두 정의에서 같다. 거리를 보존하는 사상은 [[metric-completion]]의 (1)의 (i)에 의해 단사이다.

**(2)의 증명.** $s : \mathbb{N} \to K$를 전사라 하자.

*준비.* $(w_n)$, $(x_n)$, $(w'_n)$, $(x'_n)$이 $K$의 수열이고 $(e(w_n))$, $(e(x_n))$은 $y$로, $(e(w'_n))$, $(e(x'_n))$은 $y'$으로 수렴한다고 하자. 다음을 보인다.

(가) $n$번째 항이 $e(w_n + w'_n)$, $e(w_n w'_n)$인 수열은 수렴한다.

(나) $n$번째 항이 $e(w_n + w'_n)$인 수열과 $e(x_n + x'_n)$인 수열의 극한은 같고, $n$번째 항이 $e(w_n w'_n)$인 수열과 $e(x_n x'_n)$인 수열의 극한은 같다.

수렴하는 수열은 코시 수열이므로([[cauchy-sequence-in-metric-space]]의 (3)) [[metric-completion]]의 (1)의 (iii)에 의해 네 수열은 $K$의 코시 수열이다. [[continuity-of-field-operations|절댓값과 극한]]의 (6)의 (ii)에 의해 $n$번째 항이 $w_n + w'_n$, $w_n w'_n$인 수열도 코시 수열이고, 그 $e$에 의한 상도 코시 수열이다. $Y$가 완비이므로 (가)가 성립한다.

(나)를 보이자. $|w_n - x_n| = d_Y(e(w_n), e(x_n)) \le d_Y(e(w_n), y) + d_Y(y, e(x_n))$이므로 $n$번째 항이 $|w_n - x_n|$인 실수열은 $0$으로 수렴한다. $|w'_n - x'_n|$도 그렇다. [[continuity-of-field-operations|절댓값과 극한]]의 (6)의 (i)에 의해 모든 $n$에서 $|w_n| \le B$이고 $|x'_n| \le B$인 실수 $B$가 있다. 그러면
$$
\begin{aligned}
&|(w_n + w'_n) - (x_n + x'_n)| \\
&\quad \le |w_n - x_n| + |w'_n - x'_n|, \\
&|w_n w'_n - x_n x'_n| \\
&\quad = |w_n(w'_n - x'_n) + (w_n - x_n)x'_n| \\
&\quad \le B\,|w'_n - x'_n| + B\,|w_n - x_n|
\end{aligned}
$$
이고 오른쪽은 모두 $0$으로 수렴한다. $e$가 거리를 보존하므로 $e(w_n + w'_n)$과 $e(x_n + x'_n)$ 사이의 거리, $e(w_n w'_n)$과 $e(x_n x'_n)$ 사이의 거리는 $0$으로 수렴한다. 한 수열이 $z$로 수렴하면 삼각부등식에 의해 다른 수열도 $z$로 수렴한다.

*연산과 절댓값.* $y \in Y$마다 [[extension-to-the-completion|완비화로의 연장과 유일성]]의 (2)에 의해 $y$와 $s$로 정해지는 $K$의 수열 $(x_n)$이 있고 $(e(x_n))$은 $y$로 수렴한다. $y$, $y'$에 정해진 수열을 $(x_n)$, $(x'_n)$이라 할 때, $y + y'$을 $n$번째 항이 $e(x_n + x'_n)$인 수열의 극한으로, $yy'$을 $n$번째 항이 $e(x_n x'_n)$인 수열의 극한으로 정하고 $|y|_Y = d_Y(y, e(0))$으로 정한다. (가)와 극한의 유일성에 의해 이 값들은 $y$와 $y'$으로 정해지므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수가 정해진다.

*(i).* 합과 곱에 관한 것은 (가)와 (나)이다. $|w_n| = d_Y(e(w_n), e(0))$이고 [[metric-space]]의 (2)에 의해
$$
\bigl|\,|w_n| - |y|_Y\bigr| \le d_Y(e(w_n), y)
$$
이므로 $n$번째 항이 $|w_n|$인 실수열은 $|y|_Y$로 수렴한다.

*체의 조건.* $y, y', y'' \in Y$에 정해진 수열을 $(w_n)$, $(w'_n)$, $(w''_n)$이라 하자. (i)에 의해 $n$번째 항이 $e((w_n w'_n) w''_n)$인 수열은 $(yy')y''$으로, $e(w_n(w'_n w''_n))$인 수열은 $y(y'y'')$으로 수렴한다. $K$에서 두 수열은 같으므로 극한의 유일성에 의해 $(yy')y'' = y(y'y'')$이다. 덧셈의 결합법칙, 두 교환법칙, 분배법칙도 같은 방법으로 $K$의 법칙에서 나온다. $x, x' \in K$이면 상수 수열에 (i)을 써서
$$
\begin{gathered}
e(x + x') = e(x) + e(x'), \\
e(xx') = e(x)e(x')
\end{gathered}
$$
이다. 상수 수열과 $(w_n)$에 (i)을 쓰면 $e(0) + y = y$이고 $e(1)y = y$이다. $e$가 단사이므로 $e(1) \ne e(0)$이다.

$n$번째 항이 $-w_n$인 수열은 $|(-w_n) - (-w_k)| = |w_n - w_k|$이므로 코시 수열이고, $(e(-w_n))$은 어떤 $y^{\ast}$로 수렴한다. (i)에 의해 $y + y^{\ast}$은 모든 항이 $e(0)$인 수열의 극한 $e(0)$이다. 따라서 $Y$는 덧셈으로 아벨군이고 $-y = y^{\ast}$이다.

$y \ne e(0)$이라 하자. $(w_n)$이 $0$으로 수렴한다면 $(e(w_n))$이 $e(0)$으로 수렴하여 모순이므로, [[continuity-of-field-operations|절댓값과 극한]]의 (6)의 (iii)에 의해 자연수 $M$이 있어 $n \ge M$이면 $w_n \ne 0$이고 $n$번째 항이 $v_n = w_{n+M}^{-1}$인 수열은 코시 수열이다. $(e(v_n))$의 극한을 $z$라 하자. $n$번째 항이 $e(w_{n+M})$인 수열은 [[sequence-in-a-space|위상공간의 수열과 수렴]]의 (6)에 의해 $y$로 수렴하고 $w_{n+M}v_n = 1$이므로 (i)에 의해 $yz = e(1)$이다. 따라서 $Y$는 체이고 (ii)의 앞의 두 문장이 성립한다.

*절댓값의 조건.* $|y|_Y = d_Y(y, e(0))$은 $0$ 이상이고, $0$인 것은 정확히 $y = e(0)$일 때이다. $|w_n w'_n| = |w_n|\,|w'_n|$과 $|w_n + w'_n| \le |w_n| + |w'_n|$에서 (i)과 [[limit-of-sum-and-product|극한의 사칙연산]]의 (1), (3), [[limits-preserve-inequalities|극한과 부등식]]의 (1)을 쓰면 $|yy'|_Y = |y|_Y\,|y'|_Y$이고 $|y + y'|_Y \le |y|_Y + |y'|_Y$이다. 따라서 $|\cdot|_Y$는 체 $Y$ 위의 절댓값이다.

*거리.* $(e(-w'_n))$은 $-y'$으로 수렴하므로 (i)에 의해 $|w_n - w'_n|$은 $|y - y'|_Y$로 수렴한다. 한편 $|w_n - w'_n| = d_Y(e(w_n), e(w'_n))$이고 [[metric-space]]의 (4)에 의해 이 값과 $d_Y(y, y')$의 차는 $d_Y(e(w_n), y) + d_Y(e(w'_n), y')$ 이하이므로 $d_Y(y, y')$으로 수렴한다. 따라서 $|y - y'|_Y = d_Y(y, y')$이다. (1)에 의해 $(Y, e)$는 $(K, |\cdot|)$의 완비화이다.

*하나뿐이다.* $\oplus$, $\odot$, $|\cdot|'$도 문장의 조건을 만족한다고 하자. $y, y' \in Y$에 정해진 수열을 $(w_n)$, $(w'_n)$이라 하면 $e(w_n) \oplus e(w'_n) = e(w_n + w'_n)$이다. 체 $(Y, \oplus, \odot)$와 절댓값 $|\cdot|'$에 [[continuity-of-field-operations|절댓값과 극한]]의 (2)를 쓰면 왼쪽은 $y \oplus y'$으로 수렴하고, 오른쪽은 (i)에 의해 $y + y'$으로 수렴한다. 수렴은 두 경우 모두 거리 $d_Y$의 것이므로 $y \oplus y' = y + y'$이다. 같은 방법으로 $y \odot y' = yy'$이다. 두 체의 $0$은 모두 $e(0)$이므로 $|y|' = d_Y(y, e(0)) = |y|_Y$이다.

**(3)의 증명.** (i) [[existence-of-metric-completion|완비화의 존재]]의 (3)에 의해 거리공간 $K$의 완비화 $(Y, e)$가 있고, (2)에 의해 이것은 $(K, |\cdot|)$의 완비화가 된다.

(ii) (1)에 의해 두 쌍은 거리공간 $K$의 완비화이므로, [[extension-to-the-completion|완비화로의 연장과 유일성]]의 (4)에 의해 $F \circ j = j'$인 연속 사상 $F$가 정확히 하나 있고 $F$는 거리를 보존하는 전단사이다. $y, y' \in L$에 그 항목의 (2)로 정해지는 수열을 $(w_n)$, $(w'_n)$이라 하자. [[continuity-of-field-operations|절댓값과 극한]]의 (2)에 의해 $j(w_n w'_n) = j(w_n)j(w'_n)$은 $yy'$으로 수렴하고, $F$가 연속이므로 [[continuity-preserves-convergence|연속함수는 수열의 수렴을 보존한다]]의 (2)에 의해 $F(j(w_n w'_n))$은 $F(yy')$으로 수렴한다. 그런데
$$
\begin{aligned}
&F(j(w_n w'_n)) = j'(w_n w'_n) \\
&\quad = F(j(w_n))\,F(j(w'_n))
\end{aligned}
$$
이고 오른쪽은 $F(y)F(y')$으로 수렴한다. 극한의 유일성에 의해 $F(yy') = F(y)F(y')$이다. 곱을 합으로 바꾸면 $F(y + y') = F(y) + F(y')$이다. 따라서 $F$는 환 동형사상이다. $F(0) = 0$이므로 $|F(y)|_{L'} = |F(y) - F(0)|_{L'} = |y - 0|_L = |y|_L$이다.

(iii) $0 \in K$이므로 $K$는 공집합이 아니다. $K$가 가산집합이면 [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (2)에 의해 전사가 있고, 같은 항목의 (5)에 의해 $\mathbb{Q}$는 가산이다.

**(4)의 증명.** (i) 모든 $x \in K$에서 $|x| = |j(x)|_L$이므로 $|\cdot|$은 $|\cdot|_L$을 $j$로 당긴 절댓값이다. [[non-archimedean-criterion|정수의 절댓값으로 하는 비아르키메데스 판정]]의 (4)를 쓴다.

(ii) $y \in L$, $y \ne 0$이면 $|y|_L > 0$이므로 [[metric-completion]]의 (2)에 의해 $|j(x) - y|_L < |y|_L$인 $x \in K$가 있다. (i)에 의해 $|\cdot|_L$은 비아르키메데스 절댓값이고, [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2)의 (ii)에 의해 그런 $x$에서 $|x| = |j(x)|_L = |y|_L$이다. $|0|_L = 0 = |0|$이므로 왼쪽 집합은 오른쪽 집합에 포함된다. $|x| = |j(x)|_L$이므로 거꾸로도 포함된다.

**(5)의 증명.** (i) $i_K$는 $i_K(1) = 1$인 환 준동형이다. 첫 문장은 (1)과 [[metric-completion]]의 (3)에서 나온다. $K$가 완비이고 $\mathbb{N}$에서 $K$로의 전사가 있으면 [[extension-to-the-completion|완비화로의 연장과 유일성]]의 (5)에 의해 $j$는 전단사이고, 환 준동형이므로 환 동형사상이다.

(ii) $\iota$는 $\iota(1) = 1$인 환 준동형이고, 보통 절댓값이 정하는 $\mathbb{R}$의 거리는 보통 거리이며([[absolute-value-on-a-field|체 위의 절댓값]]의 (7)의 (iii)) $|\cdot|_{\infty}$가 정하는 $\mathbb{Q}$의 거리는 그 부분공간 거리이다. [[metric-completion]]의 (4)와 (1)을 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[자명한 절댓값]
$|\cdot|$이 체 $K$ 위의 자명한 절댓값이면 $K$의 거리는 이산 거리이고, 이산 거리로는 모든 공간이 완비입니다([[complete-metric-space]]의 (3)의 (iii)). (5)의 (i)에 의해 $(K, i_K)$가 완비화입니다. 구멍이 하나도 없던 셈입니다.
:::

:::counterexample[제곱하면 거리가 얼마나 늘어나는가]
$f(x) = x^2$으로 정한 $f : \mathbb{Q} \to \mathbb{Q}$는 보통 거리로도 [[p-adic-absolute-value|p진 거리]]로도 립시츠 사상이 아닙니다.

- 보통 거리에서 $n$과 $n + 1$ 사이의 거리는 $1$이지만 $(n + 1)^2 - n^2 = 2n + 1$입니다.
- $p$진 거리에서 $x = p^{-n}$과 $x' = p^{-n} + p^n$ 사이의 거리는 $p^{-n}$이지만, $x'^2 - x^2 = 2 + p^{2n}$입니다. $p$가 홀수이면 이 값의 $p$진 절댓값은 $1$이고, $p = 2$이면 $n \ge 1$에서 $1/2$입니다.

두 경우 모두 $n$이 커지면 거리의 비가 얼마든지 커집니다. 그래서 곱셈은 [[extension-to-the-completion|완비화로의 연장과 유일성]]의 (3)으로 넓힐 수 없고, (2)에서 수열로 따로 다루었습니다.
:::

:::counterexample[보통 절댓값에서는 새 값이 생긴다]
(4)의 (ii)에서 비아르키메데스라는 가정은 뺄 수 없습니다. $(\mathbb{R}, \iota)$는 $(\mathbb{Q}, |\cdot|_{\infty})$의 완비화이고 $|\sqrt{2}| = \sqrt{2}$입니다. 유리수의 보통 절댓값은 유리수이고 $\sqrt{2}$는 무리수이므로([[square-root-exists]]의 (3)), 이 값을 갖는 유리수는 없습니다.
:::

:::counterexample[복소수체는 유리수체의 완비화가 아니다]
$\mathbb{C}$는 보통 절댓값으로 완비이고([[convergence-of-complex-sequences|복소수열의 수렴]]의 (5)), 유리수 $q$를 복소수 $q + 0i$로 보내는 준동형은 절댓값을 지킵니다. 그러나 조건 (iii)이 깨집니다. $i$와 실수 $q$ 사이의 거리는 $\sqrt{q^2 + 1} \ge 1$이므로 $i$에서 거리가 $1$보다 가까운 곳에 유리수가 없습니다.
:::

## 확인 질문

:::check[부호를 바꾸어 유리수체를 실수체에 넣어도 완비화인가?]
$e(q) = -q$로 정한 $e : \mathbb{Q} \to \mathbb{R}$를 생각합시다. $|e(q) - e(q')| = |q - q'|$이고 상은 $\mathbb{Q}$ 전체이므로 $(\mathbb{R}, e)$는 거리공간 $\mathbb{Q}$의 완비화입니다. 그러나 $e(1) = -1$이고 $e(1 \cdot 1) = -1 \ne 1 = e(1)e(1)$이므로 $e$는 환 준동형이 아니고, $\mathbb{R}$의 보통 연산으로는 체의 완비화가 아닙니다.

(2)를 $(\mathbb{R}, e)$에 쓰면 $\mathbb{R}$에 다른 곱셈이 생깁니다. $e(q)e(q') = e(qq')$이어야 하므로 새 곱은 $y \odot y' = -(yy')$이고 단위원은 $-1$입니다.
:::

:::check[실수체에서 실수체로 가는 연속인 환 준동형 가운데 1 을 1 로 보내는 것은?]
항등함수뿐입니다. $F(1) = 1$인 환 준동형은 정수 $a$, $b$($b \ne 0$)에 대하여 $F(b)F(a/b) = F(a)$, $F(a) = a$를 만족하므로 유리수를 움직이지 않습니다. 곧 $F \circ \iota = \iota$입니다. (3)의 (ii)를 $(L, j) = (L', j') = (\mathbb{R}, \iota)$에 쓰면 이런 연속 사상은 하나뿐이고, 항등함수가 그런 사상입니다.
:::
