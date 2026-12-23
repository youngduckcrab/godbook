---
title: 집합 위의 ℓᵖ 공간
title_en: The Space ℓᵖ on a Set
aliases: [수열공간, 제곱합가능한 함수, 민코프스키 부등식, "ℓ² 공간", "ℓ^p", sequence space, square-summable family, Minkowski inequality, conjugate exponent]
kind: definition
field: functional-analysis
msc: ["46B45", "46E30", "46C05"]
level: undergrad
summary: 아무 집합을 번호로 쓰는 스칼라의 모임 가운데 절댓값의 p 제곱의 합이 유한한 것 전체에 노름을 준다. 횔더 부등식과 민코프스키 부등식을 유한 합에서 얻고, p 가 커지면 공간이 넓어지는 것과 p 가 2 일 때만 내적에서 나오는 노름이라는 것을 증명한다.
requires: [set, subset, function, injective-surjective-bijective, normed-space, function-space-on-a-finite-set, sum-of-nonnegative-terms-over-a-set, absolutely-summable-scalar-function, real-power, bounded-maps-and-uniform-metric, space-of-bounded-functions-is-banach, inner-product-space, complex-inner-product-space, standard-inner-product, standard-complex-inner-product, weighted-am-gm-inequality, modulus-of-complex-number, norm-in-inner-product-space, norm-in-complex-inner-product-space, image-of-finite-set, maximum-of-finite-set, p-series, harmonic-series-diverges]
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "3절 Orthonormal Bases and ℓ²-Spaces, 3.0.1–3.0.3, 3.0.5, p.7–8"
    checked: original
    note: "3.0.2 의 정의와 3.0.3 의 내적은 이 항목에서 스칼라가 복소수이고 p = 2 인 경우이다. 출처는 벡터공간이라는 것과 곱의 합이 정해진다는 것을 'The usual proofs show', 'the CBS inequality shows' 라고만 적는다. 3.0.5 의 ξ_x 가 이 항목의 e_s 이고, 좌표가 e_s 와의 내적이라는 것도 거기 있다."
  - ref: arcozzi-functional-analysis
    loc: "2.1.1 Definition and basic properties, Lemma 2.2, p.40; Exercise 2.3, Exercise 2.4, p.41"
    checked: original
    note: "Lemma 2.2 는 평행사변형 법칙이고, Exercise 2.4 는 ℓ^∞({0, 1}) 과 ℓ¹({0, 1}) 의 노름이 내적에서 나오지 않음을 그 법칙이 깨지는 것으로 보이라는 문제이다. (7)은 같은 방법을 2 가 아닌 모든 p 와 번호가 둘 이상인 모든 집합에 쓴 것이다. Exercise 2.3 은 거꾸로 평행사변형 법칙을 만족하는 노름이 내적에서 나온다는 것이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 Inner product spaces, 1.5소절 Norm. Normed spaces, p.123–124; Exercise 1.9, p.125"
    checked: original
    note: "출처는 ℝⁿ 과 ℂⁿ 에서 1 이상인 실수 p 와 ∞ 에 대한 같은 노름을 적는다. 1 과 2 와 ∞ 가 아닌 p 의 삼각부등식에는 민코프스키 부등식이라는 이름만 적고 'we will not present it here' 라며 증명하지 않는다. p ≠ 2 이면 이 노름이 어떤 내적에서도 나오지 않고 평행사변형 법칙으로 알 수 있다고도 적는데, 반례가 되는 벡터는 적지 않는다. (3)과 (7)이 그 두 자리를 증명한다. Exercise 1.9 는 ℝ² 에서 p = 1, 2, ∞ 의 단위 공을 그리는 문제이다."
  - ref: sandoval-romero-measure-and-integration
    loc: "7.2 Hölder-Riesz and Minkowski inequalities, Lemma 7.5 (p.199), Theorem 7.6 (p.200–201), Theorem 7.7 (p.202–203), Definition 7.10, Example 7.11, Example 7.12 (p.205), Theorem 7.13 (p.206); 7.3 The spaces Lᵖ, Definition 7.14 (p.207), Example 7.25 (p.213); 7.4 Exercises, Exercise 7.10 (p.217)"
    checked: original
    note: "측도공간 위의 Lᵖ 에서 횔더 부등식과 민코프스키 부등식을 영 부등식으로 증명한다. Definition 7.10 은 셈측도의 경우를 실수열의 공간 ℓᵖ(ℝ) 로 적고, 이것이 이 항목에서 I = ℕ, 𝕂 = ℝ 인 경우이다. (2), (3)은 이 부등식들을 측도 없이 아무 집합 위의 합으로 적은 것이다. Example 7.11 의 1/k 는 예시 '조화수열이 속하는 공간'의 수열이고, Example 7.12 는 전체의 측도가 ∞ 일 때 값이 모두 1 인 함수가 L^∞ 에만 든다는 것으로 (9)의 마지막 문장과 이어진다. Exercise 7.10 은 셈측도에서 지수가 커지면 공간이 커진다는 (5)의 포함 관계를 찾게 한다. Theorem 7.13 의 유한 측도에서의 부등식을 p = 1, q = 2 로 쓰면 첫 확인 질문의 상수 √n 이 나온다. Example 7.25 는 p = 1/2 에서 삼각부등식이 깨지는 예이고, 반례 '지수 $1/2$로 쓴 같은 식'과 지수가 같다."
  - ref: trench-real-analysis
    loc: "8.1 Introduction to Metric Spaces, Lemma 8.1.7, Lemma 8.1.8, Theorem 8.1.9 와 증명, trench_real_analysis.tex:36756–36909; Example 8.1.3, Example 8.1.4, tex:36940–36999; 연습문제 8.1.19, 8.1.21, 8.1.30, tex:37870–38014"
    checked: original
    note: "실수 유한 개의 횔더 부등식과 민코프스키 부등식을 증명하고, 실수열의 공간 ℓ_p 와 ℓ_∞ 를 노름공간으로 만든다. (2), (3)에서 I 가 유한집합이거나 ℕ 이고 𝕂 = ℝ 인 경우이다. Theorem 8.1.9 와 연습문제 8.1.21 (a), (b)는 지수가 커지면 노름이 커지지 않는다는 (5)이고, 연습문제 8.1.30 은 켤레 지수의 두 수열의 곱이 ℓ_1 에 든다는 (2)의 앞부분이다. 연습문제 8.1.19 는 지수가 0 과 1 사이이면 민코프스키 부등식이 거짓임을 보이라는 것으로, 반례 '지수 $1/2$로 쓴 같은 식'이 그 한 경우이다."
  - ref: lebl-basic-analysis
    loc: "7.1.1 Exercises, Exercise 7.1.13 (p.263)"
    checked: original
    note: "제곱의 합이 유한한 실수열의 공간 ℓ² 에서 코시–슈바르츠 부등식을 보이고 거리공간으로 만드는 문제이다. (6)과 (2)에서 I = ℕ, 𝕂 = ℝ, p = 2 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$는 [[normed-space]]의 스칼라의 약속의 것, 곧 $\mathbb{R}$이거나 $\mathbb{C}$이고, $I$는 아무 집합이다. $\mathbb{K}^I$는 $I$에서 $\mathbb{K}$로의 함수 전체의 집합이고, 점마다의 덧셈과 스칼라배로 $\mathbb{K}$ 위의 벡터공간이다([[function-space-on-a-finite-set|함수의 공간]]의 (1)). $s \in I$에서 값이 $1$이고 다른 점에서 $0$인 함수 $e_s \in \mathbb{K}^I$도 그 항목의 것이다. $x \in \mathbb{K}^I$의 $s$에서의 값 $x(s)$를 $x$의 $s$번째 **좌표**라 한다. 노름과 노름공간, $\mathbb{K}$ 위의 내적공간, 켤레 $\overline{z}$도 [[normed-space]]의 것이고, 집합 위의 $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set]], $\mathbb{K}$의 값을 갖는 함수의 절대합가능과 합은 [[absolutely-summable-scalar-function]]의 것이다.

**거듭제곱의 약속.** 양수 $t$와 실수 $r$의 $t^r$는 [[real-power|양수의 실수 거듭제곱]]의 것이고, 실수 $r > 0$에 대하여 $0^r = 0$으로 둔다. 이 강의에서 $0$ 이상인 실수의 거듭제곱은 늘 이 뜻이다.

**켤레 지수.** $1 \le p \le \infty$라고 쓰면 $p$는 $1$ 이상인 실수이거나 기호 $\infty$이다. $p$, $q$가 서로 **켤레 지수**(conjugate exponents)인 것은 정확히 $p$와 $q$가 $1$보다 큰 실수이고 $p^{-1} + q^{-1} = 1$이거나, $p$, $q$ 가운데 하나가 $1$이고 다른 하나가 $\infty$일 때이다.

**정의.** $1 \le p < \infty$이면
$$
\begin{aligned}
&\ell^p(I) \\
&\quad = \Bigl\{x \in \mathbb{K}^I : \sum_{s \in I} |x(s)|^p < \infty\Bigr\}, \\
&\lVert x \rVert_{\ell^p} = \Bigl(\sum_{s \in I} |x(s)|^p\Bigr)^{1/p}
\end{aligned}
$$
로 정한다. $\ell^\infty(I)$는 $\{|x(s)| : s \in I\}$가 위로 유계인 $x \in \mathbb{K}^I$ 전체의 집합이고,
$$
\lVert x \rVert_{\ell^\infty} = \sup\{|x(s)| : s \in I\}
$$
이며, $I = \emptyset$이면 $\lVert x \rVert_{\ell^\infty} = 0$으로 둔다. $\mathbb{K}$가 어느 쪽인지는 문맥으로 정하거나 말로 밝힌다.

다음이 성립한다. $s, t \in I$이고, 따로 말이 없으면 $1 \le p \le \infty$이다.

1. (거듭제곱의 계산) $a$, $b$가 $0$ 이상인 실수이고 $r$, $r'$가 양수이면 $(ab)^r = a^r b^r$, $(a^r)^{r'} = a^{r r'}$, $a^r a^{r'} = a^{r + r'}$, $a^1 = a$, $a^{1/2} = \sqrt{a}$이다. $a < b$인 것은 정확히 $a^r < b^r$일 때이고, $a^r = 0$인 것은 정확히 $a = 0$일 때이다.
2. (**횔더 부등식**, Hölder's inequality) $p$, $q$가 켤레 지수이고 $x \in \ell^p(I)$, $y \in \ell^q(I)$이면, $s$에서의 값이 $x(s)\,y(s)$인 함수는 절대합가능하고
   $$
   \begin{aligned}
   &\Bigl| \sum_{s \in I} x(s)\,y(s) \Bigr| \\
   &\quad \le \sum_{s \in I} |x(s)\,y(s)| \\
   &\quad \le \lVert x \rVert_{\ell^p} \lVert y \rVert_{\ell^q}
   \end{aligned}
   $$
   이다. $y(s)$를 $\overline{y(s)}$로 바꾸어도 같다.
3. (노름공간) $\ell^p(I)$는 $\mathbb{K}^I$의 부분공간이고 $\lVert \cdot \rVert_{\ell^p}$는 그 위의 노름이다. 특히 $x, y \in \ell^p(I)$이면 $\lVert x + y \rVert_{\ell^p} \le \lVert x \rVert_{\ell^p} + \lVert y \rVert_{\ell^p}$이다(**민코프스키 부등식**, Minkowski's inequality). $\ell^p(I)$를 노름공간이라 하면 이 노름을 준 것이다. $\ell^\infty(I)$는 집합으로서 [[bounded-maps-and-uniform-metric|유계 사상의 공간]]의 $\operatorname{Bd}(I, \mathbb{K})$와 같고, 그 노름이 정하는 거리는 고른 거리 $d_\infty$이다. 또 $\lVert \cdot \rVert_{\ell^\infty}$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간]]에서 $\operatorname{Bd}(I, \mathbb{K})$에 준 고른 노름 $\lVert \cdot \rVert_\infty$와 같은 노름이다.
4. (좌표와 한 점의 함수)
   - (i) $x \in \ell^p(I)$이면 $|x(s)| \le \lVert x \rVert_{\ell^p}$이다. 또 $e_s \in \ell^p(I)$이고 $\lVert e_s \rVert_{\ell^p} = 1$이다.
   - (ii) $x \in \ell^p(I)$, $z \in \mathbb{K}^I$이고 모든 $s$에서 $|z(s)| \le |x(s)|$이면 $z \in \ell^p(I)$이고 $\lVert z \rVert_{\ell^p} \le \lVert x \rVert_{\ell^p}$이다. 모든 $s$에서 $|z(s)| = |x(s)|$이면 두 노름이 같다.
   - (iii) (유한집합에서 재기) $M \ge 0$이 실수이고 $p < \infty$라 하자. $x \in \mathbb{K}^I$가 $\ell^p(I)$의 원소이고 $\lVert x \rVert_{\ell^p} \le M$인 것은 정확히 $I$의 모든 유한 부분집합 $F$에서 $\sum_{s \in F} |x(s)|^p \le M^p$일 때이다. $x \in \ell^\infty(I)$이고 $\lVert x \rVert_{\ell^\infty} \le M$인 것은 정확히 모든 $s \in I$에서 $|x(s)| \le M$일 때이다.
5. (지수가 커지면) $1 \le p < q \le \infty$이면 $\ell^p(I) \subseteq \ell^q(I)$이고, 모든 $x \in \ell^p(I)$에서 $\lVert x \rVert_{\ell^q} \le \lVert x \rVert_{\ell^p}$이다.
6. ($p = 2$의 내적) $x, y \in \ell^2(I)$에 대하여
   $$
   \langle x, y \rangle = \sum_{s \in I} x(s)\,\overline{y(s)}
   $$
   로 정하면, $\ell^2(I)$는 $\mathbb{K}$ 위의 내적공간이다. 곧 $\mathbb{K} = \mathbb{R}$이면 [[inner-product-space|내적공간]]이고, $\mathbb{K} = \mathbb{C}$이면 [[complex-inner-product-space|복소 내적공간]]이다. 이 내적이 정하는 노름은 $\lVert \cdot \rVert_{\ell^2}$이다. 모든 $x \in \ell^2(I)$에서 $\langle x, e_s \rangle = x(s)$이고, $\langle e_s, e_t \rangle$는 $s = t$이면 $1$, $s \ne t$이면 $0$이다. $n$이 자연수이고 $I = \{1, \dots, n\}$이면 $\ell^2(I)$는 표준내적을 준 $\mathbb{R}^n$이거나 $\mathbb{C}^n$이다([[standard-inner-product|ℝⁿ 의 표준내적]], [[standard-complex-inner-product|ℂⁿ 의 표준내적]]).
7. (내적에서 나오는 노름) $\lVert \cdot \rVert_{\ell^p}$가 $\ell^p(I)$ 위의 어떤 내적이 정하는 노름인 것은 정확히 $p = 2$이거나 $I$의 원소가 많아야 하나일 때이다.
8. (번호를 옮기거나 줄이기) $\varphi : J \to I$가 단사이고 $x \in \ell^p(I)$이면 $x \circ \varphi \in \ell^p(J)$이고 $\lVert x \circ \varphi \rVert_{\ell^p} \le \lVert x \rVert_{\ell^p}$이다. $s \notin \varphi(J)$인 모든 $s$에서 $x(s) = 0$이면 등호가 성립한다. 거꾸로 $y \in \ell^p(J)$이면, $\varphi(j)$에서의 값이 $y(j)$이고 $I - \varphi(J)$에서 값이 $0$인 함수는 $\ell^p(I)$의 원소이고 그 노름은 $\lVert y \rVert_{\ell^p}$이다. 특히 $\varphi$가 전단사이면, $x$를 $x \circ \varphi$로 보내는 함수는 $\ell^p(I)$에서 $\ell^p(J)$로의 노름을 보존하는 전단사 선형사상이다.
9. (작은 번호 집합) $\ell^p(\emptyset) = \{0\}$이다. $I = \{b\}$이면 모든 $p$에서 $\ell^p(I) = \mathbb{K}^I$이고 $\lVert x \rVert_{\ell^p} = |x(b)|$이다. $I$가 유한집합이면 모든 $p$에서 $\ell^p(I) = \mathbb{K}^I$이다. $I$가 무한집합이면, 값이 모두 $1$인 함수는 $\ell^\infty(I)$에 속하고 $p < \infty$인 어느 $\ell^p(I)$에도 속하지 않는다.
:::

:::english
$\mathbb{K}$ is as in the convention on scalars in the entry on normed spaces, that is, $\mathbb{R}$ or $\mathbb{C}$, and $I$ is any set. $\mathbb{K}^I$ is the set of all functions from $I$ to $\mathbb{K}$, a vector space over $\mathbb{K}$ under pointwise addition and scalar multiplication. The function $e_s \in \mathbb{K}^I$, with value $1$ at $s \in I$ and $0$ elsewhere, is the one from the same entry. The value $x(s)$ of $x \in \mathbb{K}^I$ at $s$ is called the $s$th **coordinate** of $x$. Norms and normed spaces, inner product spaces over $\mathbb{K}$, the conjugate $\overline{z}$, sums of nonnegative terms over a set, absolute summability and sums of $\mathbb{K}$-valued functions are those of the corresponding entries.

**Convention on powers.** For positive $t$ and real $r$, $t^r$ is the real power of a positive number, and for real $r > 0$ we set $0^r = 0$. In this course powers of real numbers that are at least $0$ always have this meaning.

**Conjugate exponents.** When we write $1 \le p \le \infty$, $p$ is a real number at least $1$ or the symbol $\infty$. $p$ and $q$ are **conjugate exponents** if and only if either both are real numbers greater than $1$ with $p^{-1} + q^{-1} = 1$, or one of them is $1$ and the other is $\infty$.

**Definition.** For $1 \le p < \infty$ set
$$
\begin{aligned}
&\ell^p(I) \\
&\quad = \Bigl\{x \in \mathbb{K}^I : \sum_{s \in I} |x(s)|^p < \infty\Bigr\}, \\
&\lVert x \rVert_{\ell^p} = \Bigl(\sum_{s \in I} |x(s)|^p\Bigr)^{1/p}.
\end{aligned}
$$
$\ell^\infty(I)$ is the set of all $x \in \mathbb{K}^I$ for which $\{|x(s)| : s \in I\}$ is bounded above, and
$$
\lVert x \rVert_{\ell^\infty} = \sup\{|x(s)| : s \in I\},
$$
with $\lVert x \rVert_{\ell^\infty} = 0$ if $I = \emptyset$. Which $\mathbb{K}$ is meant is clear from the context or is stated in words.

The following hold. Here $s, t \in I$, and $1 \le p \le \infty$ unless stated otherwise.

1. (Computing with powers) If $a$, $b$ are real numbers at least $0$ and $r$, $r'$ are positive, then $(ab)^r = a^r b^r$, $(a^r)^{r'} = a^{r r'}$, $a^r a^{r'} = a^{r + r'}$, $a^1 = a$ and $a^{1/2} = \sqrt{a}$. We have $a < b$ if and only if $a^r < b^r$, and $a^r = 0$ if and only if $a = 0$.
2. (**Hölder's inequality**) If $p$, $q$ are conjugate exponents, $x \in \ell^p(I)$ and $y \in \ell^q(I)$, then the function with value $x(s)\,y(s)$ at $s$ is absolutely summable and
   $$
   \begin{aligned}
   &\Bigl| \sum_{s \in I} x(s)\,y(s) \Bigr| \\
   &\quad \le \sum_{s \in I} |x(s)\,y(s)| \\
   &\quad \le \lVert x \rVert_{\ell^p} \lVert y \rVert_{\ell^q}.
   \end{aligned}
   $$
   The same holds with $\overline{y(s)}$ in place of $y(s)$.
3. (Normed space) $\ell^p(I)$ is a subspace of $\mathbb{K}^I$ and $\lVert \cdot \rVert_{\ell^p}$ is a norm on it. In particular, if $x, y \in \ell^p(I)$, then $\lVert x + y \rVert_{\ell^p} \le \lVert x \rVert_{\ell^p} + \lVert y \rVert_{\ell^p}$ (**Minkowski's inequality**). As a normed space, $\ell^p(I)$ carries this norm. As a set, $\ell^\infty(I)$ equals the set $\operatorname{Bd}(I, \mathbb{K})$ of bounded maps, and the metric determined by its norm is the uniform metric $d_\infty$. Moreover, $\lVert \cdot \rVert_{\ell^\infty}$ is the same norm as the uniform norm $\lVert \cdot \rVert_\infty$ given to $\operatorname{Bd}(I, \mathbb{K})$ in the entry on spaces of bounded functions.
4. (Coordinates and functions of one point)
   - (i) If $x \in \ell^p(I)$, then $|x(s)| \le \lVert x \rVert_{\ell^p}$. Also $e_s \in \ell^p(I)$ and $\lVert e_s \rVert_{\ell^p} = 1$.
   - (ii) If $x \in \ell^p(I)$, $z \in \mathbb{K}^I$ and $|z(s)| \le |x(s)|$ for all $s$, then $z \in \ell^p(I)$ and $\lVert z \rVert_{\ell^p} \le \lVert x \rVert_{\ell^p}$. If $|z(s)| = |x(s)|$ for all $s$, the two norms are equal.
   - (iii) (Measuring on finite sets) Let $M \ge 0$ be real and $p < \infty$. Then $x \in \mathbb{K}^I$ belongs to $\ell^p(I)$ with $\lVert x \rVert_{\ell^p} \le M$ if and only if $\sum_{s \in F} |x(s)|^p \le M^p$ for every finite subset $F$ of $I$. And $x \in \ell^\infty(I)$ with $\lVert x \rVert_{\ell^\infty} \le M$ if and only if $|x(s)| \le M$ for all $s \in I$.
5. (Larger exponents) If $1 \le p < q \le \infty$, then $\ell^p(I) \subseteq \ell^q(I)$, and $\lVert x \rVert_{\ell^q} \le \lVert x \rVert_{\ell^p}$ for all $x \in \ell^p(I)$.
6. (The inner product for $p = 2$) For $x, y \in \ell^2(I)$ set
   $$
   \langle x, y \rangle = \sum_{s \in I} x(s)\,\overline{y(s)}.
   $$
   This makes $\ell^2(I)$ an inner product space over $\mathbb{K}$, that is, a real inner product space if $\mathbb{K} = \mathbb{R}$ and a complex inner product space if $\mathbb{K} = \mathbb{C}$. The norm it determines is $\lVert \cdot \rVert_{\ell^2}$. For all $x \in \ell^2(I)$ we have $\langle x, e_s \rangle = x(s)$, and $\langle e_s, e_t \rangle$ is $1$ if $s = t$ and $0$ if $s \ne t$. If $n$ is a natural number and $I = \{1, \dots, n\}$, then $\ell^2(I)$ is $\mathbb{R}^n$ or $\mathbb{C}^n$ with the standard inner product.
7. (Norms that come from an inner product) $\lVert \cdot \rVert_{\ell^p}$ is the norm determined by some inner product on $\ell^p(I)$ if and only if $p = 2$ or $I$ has at most one element.
8. (Relabelling and restricting) If $\varphi : J \to I$ is injective and $x \in \ell^p(I)$, then $x \circ \varphi \in \ell^p(J)$ and $\lVert x \circ \varphi \rVert_{\ell^p} \le \lVert x \rVert_{\ell^p}$. Equality holds if $x(s) = 0$ for all $s \notin \varphi(J)$. Conversely, if $y \in \ell^p(J)$, then the function with value $y(j)$ at $\varphi(j)$ and value $0$ on $I - \varphi(J)$ belongs to $\ell^p(I)$ and its norm is $\lVert y \rVert_{\ell^p}$. In particular, if $\varphi$ is a bijection, the function sending $x$ to $x \circ \varphi$ is a norm-preserving bijective linear map from $\ell^p(I)$ to $\ell^p(J)$.
9. (Small index sets) $\ell^p(\emptyset) = \{0\}$. If $I = \{b\}$, then $\ell^p(I) = \mathbb{K}^I$ and $\lVert x \rVert_{\ell^p} = |x(b)|$ for every $p$. If $I$ is finite, then $\ell^p(I) = \mathbb{K}^I$ for every $p$. If $I$ is infinite, the function whose values are all $1$ belongs to $\ell^\infty(I)$ and to no $\ell^p(I)$ with $p < \infty$.
:::

## 직관

좌표가 유한 개인 벡터의 길이는 좌표의 제곱을 더해 제곱근을 취한 수입니다. 좌표가 무한히 많아도 제곱의 합이 유한하면 같은 식으로 길이를 잴 수 있습니다. 그런 벡터만 모은 것이 $\ell^2(I)$입니다. 제곱 대신 $p$제곱을 쓰면 같은 벡터를 다른 자로 재는 것이 됩니다. $p = 1$이면 좌표의 크기를 모두 더하고, $p = \infty$이면 가장 큰 좌표에만 주목합니다. $p$가 커질수록 큰 좌표의 몫이 커지고 작은 좌표들은 덜 중요해집니다.

(5)는 이 말을 정확히 한 것입니다. 좌표가 모두 $1$ 이하이면 지수를 키울 때 각 항이 작아지기만 합니다. 그래서 작은 $p$에서 합이 유한하면 큰 $p$에서도 유한합니다. 번호가 유한 개이면 모든 $p$의 공간이 같은 벡터를 담고 재는 자만 다릅니다. 자연수를 번호로 쓰면 담긴 벡터부터 달라집니다.

횔더 부등식 (2)는 서로 다른 자로 잰 두 벡터를 짝짓게 해 줍니다. $x$의 좌표가 천천히 작아지면 $y$의 좌표가 그만큼 빨리 작아져야 곱의 합이 유한한데, 켤레 지수는 그 균형을 적은 것입니다. $p = 2$만 켤레 지수가 자기 자신이어서 같은 공간의 두 벡터를 짝지을 수 있고, 거기서 (6)의 내적이 나옵니다. (7)은 번호가 둘 이상이고 $p$가 $2$가 아니면, 다른 식으로 내적을 정해 보아도 그 길이가 $\ell^p$의 노름이 되지는 않는다는 것까지 말합니다.

## 성질의 증명

아래에서 "음이 아닌 합 (n)"은 [[sum-of-nonnegative-terms-over-a-set]], "합 (n)"은 [[absolutely-summable-scalar-function]]의 번호이다.

:::proof
**1의 증명.** $a$, $b$가 모두 양수이면 [[real-power|양수의 실수 거듭제곱]]의 (1), (3), (4), (6)의 (ii)이다. $a^r < b^r$이면 $a < b$라는 것은, $a \ge b$이면 $a^r \ge b^r$이라는 데서 나온다. $a$나 $b$가 $0$이면 약속 $0^r = 0$과, 양수의 거듭제곱이 양수라는 것에서 모든 식이 바로 나온다.

**2의 증명.** $|\overline{y(s)}| = |y(s)|$이므로 $\overline{y}$도 $\ell^q(I)$의 원소이고 노름이 같다. 따라서 $x(s)\,y(s)$에 대해서만 보이면 된다. 첫째 부등식은 절대합가능하다는 것을 보인 뒤의 합 (2)의 (ii)이다.

$p$, $q$가 $1$보다 큰 실수라 하자. $F \subseteq I$가 원소를 $k$개 갖는 유한집합이고 $k \ge 1$이면, $F$를 늘어놓아 [[weighted-am-gm-inequality|가중 산술–기하 평균 부등식과 횔더 부등식]]의 (4)를 실수의 열 $|x(s)|$, $|y(s)|$에 쓰고 음이 아닌 합 (2)의 (ii)와 (1)을 쓰면
$$
\begin{aligned}
&\sum_{s \in F} |x(s)\,y(s)| \\
&\quad \le \Bigl(\sum_{s \in F} |x(s)|^p\Bigr)^{1/p} \\
&\qquad \cdot \Bigl(\sum_{s \in F} |y(s)|^q\Bigr)^{1/q} \\
&\quad \le \lVert x \rVert_{\ell^p} \lVert y \rVert_{\ell^q}
\end{aligned}
$$
이다. $F = \emptyset$이면 왼쪽이 $0$이다. $F$는 임의의 유한 부분집합이므로 음이 아닌 합 (2)의 (iii)에 의해 $\sum_{s \in I} |x(s)\,y(s)| \le \lVert x \rVert_{\ell^p} \lVert y \rVert_{\ell^q}$이다.

$p = 1$, $q = \infty$라 하자. 모든 $s$에서 $|x(s)\,y(s)| \le \lVert y \rVert_{\ell^\infty} |x(s)|$이므로 음이 아닌 합 (3), (4)에 의해 $\sum_{s \in I} |x(s)\,y(s)| \le \lVert y \rVert_{\ell^\infty} \lVert x \rVert_{\ell^1}$이다. $p = \infty$, $q = 1$이면 $x$와 $y$의 자리를 바꾼다.

**3의 증명.** 값이 모두 $0$인 함수는 $\ell^p(I)$의 원소이다. $x \in \ell^p(I)$이고 $c \in \mathbb{K}$라 하자. $p < \infty$이면 (1)에 의해 $|c\,x(s)|^p = |c|^p |x(s)|^p$이므로 음이 아닌 합 (4)와 (1)에 의해 $cx \in \ell^p(I)$이고 $\lVert cx \rVert_{\ell^p} = |c|\,\lVert x \rVert_{\ell^p}$이다. $\lVert x \rVert_{\ell^p} = 0$이면 (1)에 의해 $\sum_{s \in I} |x(s)|^p = 0$이고, 음이 아닌 합 (5)와 (1)에 의해 모든 $x(s) = 0$이다. $p = \infty$이고 $I \ne \emptyset$이면, 모든 $s$에서 $|c\,x(s)| = |c|\,|x(s)| \le |c|\,\lVert x \rVert_{\ell^\infty}$이므로 $cx \in \ell^\infty(I)$이고 $\lVert cx \rVert_{\ell^\infty} \le |c|\,\lVert x \rVert_{\ell^\infty}$이다. $c \ne 0$이면 이것을 $c^{-1}$과 $cx$에 써서 반대쪽 부등식을 얻고, $c = 0$이면 양변이 $0$이다. $\lVert x \rVert_{\ell^\infty} = 0$이면 모든 $x(s) = 0$이다. $p = \infty$이고 $I = \emptyset$이면 공간이 $\{0\}$이어서 모든 것이 분명하다. 노름이 $0$ 이상인 것은 정의에서 바로 나온다.

$x, y \in \ell^p(I)$라 하고 $z = x + y$로 둔다. $p = \infty$이면 모든 $s$에서 $|z(s)| \le |x(s)| + |y(s)| \le \lVert x \rVert_{\ell^\infty} + \lVert y \rVert_{\ell^\infty}$이므로 $z \in \ell^\infty(I)$이고 삼각부등식이 성립한다. $p = 1$이면 $|z(s)| \le |x(s)| + |y(s)|$를 음이 아닌 합 (3), (4)로 더하면 된다.

$1 < p < \infty$라 하자. 먼저 $m(s)$를 $|x(s)|$와 $|y(s)|$ 가운데 작지 않은 것이라 하면 $|z(s)| \le 2m(s)$이므로 (1)에 의해
$$
\begin{aligned}
|z(s)|^p &\le 2^p\,m(s)^p \\
&\le 2^p\bigl(|x(s)|^p + |y(s)|^p\bigr)
\end{aligned}
$$
이다. 따라서 $z \in \ell^p(I)$이다. $N = \lVert z \rVert_{\ell^p}$로 두자. $N = 0$이면 삼각부등식은 분명하다. $N > 0$이라 하고 $q = p(p - 1)^{-1}$로 두면 $q > 1$이고 $p^{-1} + q^{-1} = 1$이다. $s$에서의 값이 $|z(s)|^{p-1}$인 함수 $w$는 (1)에 의해 $w(s)^q = |z(s)|^p$를 만족하므로 $\ell^q(I)$의 원소이고
$$
\lVert w \rVert_{\ell^q} = (N^p)^{1/q} = N^{p-1}
$$
이다. 모든 $s$에서
$$
\begin{aligned}
|z(s)|^p &= |z(s)|\,w(s) \\
&\le |x(s)|\,w(s) + |y(s)|\,w(s)
\end{aligned}
$$
이므로, 양변을 더하고 (2)를 쓰면
$$
\begin{aligned}
N^p &\le \lVert x \rVert_{\ell^p} \lVert w \rVert_{\ell^q} + \lVert y \rVert_{\ell^p} \lVert w \rVert_{\ell^q} \\
&= \bigl(\lVert x \rVert_{\ell^p} + \lVert y \rVert_{\ell^p}\bigr) N^{p-1}
\end{aligned}
$$
이다. 양수 $N^{p-1}$로 나누면 $N \le \lVert x \rVert_{\ell^p} + \lVert y \rVert_{\ell^p}$이다.

마지막 부분을 보자. [[normed-space]]의 (4)의 (i)과 (2)의 (iv)에 의해 $x$의 상이 $\mathbb{K}$에서 유계인 것은 정확히 $\{|x(s)| : s \in I\}$가 위로 유계일 때이다. $x, y \in \ell^\infty(I)$이면 $\lVert x - y \rVert_{\ell^\infty}$와 $d_\infty(x, y)$는 모두 $|x(s) - y(s)|$의 상한이고, $I = \emptyset$이면 모두 $0$이다. $\lVert x \rVert_{\ell^\infty}$와 고른 노름 $\lVert x \rVert_\infty$도 모두 $|x(s)|$의 상한이고, $I = \emptyset$이면 모두 $0$이다.

**4의 증명.** (iii) $p < \infty$이면 (1)에 의해 $\lVert x \rVert_{\ell^p} \le M$은 $\sum_{s \in I} |x(s)|^p \le M^p$과 같은 말이고, 음이 아닌 합 (2)의 (ii), (iii)에 의해 이것은 모든 유한 부분집합에서 성립한다는 것과 같다. $p = \infty$이면 상한의 정의이고, $I = \emptyset$이면 양쪽이 모두 참이다. (i) 첫 부등식은 $M = \lVert x \rVert_{\ell^p}$와 $F = \{s\}$로 (iii)과 (1)을 쓴 것이다. $|e_s(t)|^p$은 $t = s$이면 $1$, 아니면 $0$이므로 음이 아닌 합 (3)에 의해 그 합은 $1$이고, $|e_s(t)|$의 상한도 $1$이다. (ii) $p < \infty$이면 (1)과 음이 아닌 합 (3)이고, $p = \infty$이면 $\lVert x \rVert_{\ell^\infty}$가 모든 $|z(s)|$ 이상이기 때문이다. 둘째 문장은 $x$와 $z$의 자리를 바꾸어 한 번 더 쓴 것이다.

**5의 증명.** $x \in \ell^p(I)$, $N = \lVert x \rVert_{\ell^p}$라 하자. $q = \infty$이면 (4)의 (i)과 (iii)이다. $q < \infty$라 하자. $N = 0$이면 $x = 0$이므로 분명하다. $N > 0$이면 $u(s) = |x(s)| N^{-1}$로 둘 때 (4)의 (i)에 의해 $0 \le u(s) \le 1$이고, (1)에 의해 $u(s)^q = u(s)^p u(s)^{q-p} \le u(s)^p$이다. 더하면
$$
\begin{aligned}
\sum_{s \in I} u(s)^q &\le \sum_{s \in I} u(s)^p \\
&= N^{-p} N^p = 1
\end{aligned}
$$
이다. $|x(s)|^q = N^q u(s)^q$이므로 $\sum_{s \in I} |x(s)|^q \le N^q$이고, $\lVert x \rVert_{\ell^q} \le N$이다.

**6의 증명.** (2)를 $p = q = 2$로 쓰면 $\langle x, y \rangle$의 합이 정해진다. 합 (2)의 (i)에 의해 첫째 자리에 대하여 선형이고 $\langle y, x \rangle = \overline{\langle x, y \rangle}$이다. $\mathbb{K} = \mathbb{R}$이면 이것은 대칭이다. $x(s)\,\overline{x(s)}$는 실수 $|x(s)|^2$($\mathbb{K} = \mathbb{C}$이면 그것을 복소수로 옮긴 것, [[modulus-of-complex-number|복소수의 절댓값]]의 (2))이므로 합 (1)의 (i)에 의해 $\langle x, x \rangle$는 $0$ 이상인 실수 $\sum_{s \in I} |x(s)|^2 = \lVert x \rVert_{\ell^2}^2$이고, (3)에 의해 이것이 $0$이면 $x = 0$이다. 따라서 내적이고, (1)의 $a^{1/2} = \sqrt{a}$에 의해 그것이 정하는 노름은 $\lVert x \rVert_{\ell^2}$이다. $x(a)\,\overline{e_s(a)}$는 $a = s$에서 $x(s)$이고 다른 곳에서 $0$이므로 합 (3)의 (ii)와 (1)의 (ii)에 의해 $\langle x, e_s \rangle = x(s)$이고, 따라서 $\langle e_s, e_t \rangle = e_s(t)$이다. $I = \{1, \dots, n\}$이면 $I$가 유한집합이어서 $\ell^2(I) = \mathbb{K}^I$이고([[function-space-on-a-finite-set|함수의 공간]]의 (5)에 의해 이것이 $\mathbb{K}^n$이다), 합 (1)의 (ii)에 의해 내적은 표준내적의 식이다.

**7의 증명.** $p = 2$이면 (6)이다. $I$의 원소가 많아야 하나이면 (9)에 의해 $\ell^p(I) = \ell^2(I)$이고 두 노름이 같으므로 (6)의 내적이 그 노름을 정한다.

거꾸로 $p \ne 2$이고 $s \ne t$인 $s, t \in I$가 있다고 하자. 어떤 내적이 $\lVert \cdot \rVert_{\ell^p}$를 정한다면 [[norm-in-inner-product-space|내적공간의 노름]]의 (7)이나 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (7)의 평행사변형 법칙에 의해
$$
\begin{aligned}
&\lVert e_s + e_t \rVert_{\ell^p}^2 + \lVert e_s - e_t \rVert_{\ell^p}^2 \\
&\quad = 2\bigl(\lVert e_s \rVert_{\ell^p}^2 + \lVert e_t \rVert_{\ell^p}^2\bigr) = 4
\end{aligned}
$$
이어야 한다. $p = \infty$이면 왼쪽은 $1 + 1 = 2$이다. $p < \infty$이면 $\lVert e_s \pm e_t \rVert_{\ell^p} = 2^{1/p}$이므로 왼쪽은 $2 \cdot 2^{2/p}$이고, 이것이 $4$이려면 $2^{2/p} = 2$, 곧 $p = 2$이어야 한다([[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)). 어느 경우에나 모순이다.

**8의 증명.** $\varphi$는 $J$에서 $\varphi(J)$로의 전단사이다. $p < \infty$이면 음이 아닌 합 (7)과 (3)에 의해
$$
\begin{aligned}
&\sum_{j \in J} |x(\varphi(j))|^p \\
&\quad = \sum_{s \in \varphi(J)} |x(s)|^p \\
&\quad \le \sum_{s \in I} |x(s)|^p
\end{aligned}
$$
이고, $\varphi(J)$ 밖에서 $x(s) = 0$이면 등호가 성립한다. $p = \infty$이면 $|x(\varphi(j))| \le \lVert x \rVert_{\ell^\infty}$이고, $\varphi(J)$ 밖에서 $x(s) = 0$이면 모든 $s \in I$에서 $|x(s)| \le \lVert x \circ \varphi \rVert_{\ell^\infty}$이므로 (4)의 (iii)에 의해 등호가 성립한다. 거꾸로 $y \in \ell^p(J)$에서 만든 함수를 $x$라 하면 $x \circ \varphi = y$이고, $p < \infty$이면 위의 식에서 등호가 성립하므로 $x \in \ell^p(I)$이다. $p = \infty$이면 $|x(s)| \le \lVert y \rVert_{\ell^\infty}$이므로 $x \in \ell^\infty(I)$이다. 노름은 앞에서 보인 등호로 같다. $\varphi$가 전단사이면 $x$를 $x \circ \varphi$로 보내는 함수는 선형이고, $y$를 $y \circ \varphi^{-1}$로 보내는 함수가 그 역함수이다.

**9의 증명.** $\mathbb{K}^\emptyset$의 원소는 빈 함수 하나이고 그것이 영벡터이다. $I$가 유한집합이면 합과 상한이 모두 유한하므로 $\ell^p(I) = \mathbb{K}^I$이다(음이 아닌 합 (1)의 (i), [[image-of-finite-set]], [[maximum-of-finite-set]]). $I = \{b\}$이면 $p < \infty$일 때 $(|x(b)|^p)^{1/p} = |x(b)|$이고 $p = \infty$일 때 상한이 $|x(b)|$이다. $I$가 무한집합이고 모든 값이 $1$인 함수가 $p < \infty$인 $\ell^p(I)$에 속한다면, 합 (7)을 $r = 1$로 써서 $I$가 유한집합이 되어 모순이다.
:::

## 예시와 반례

:::example[평면의 한 벡터를 여러 자로 재기]
$I = \{1, 2\}$이고 $x = (3, 4)$라 합시다. $\lVert x \rVert_{\ell^1} = 7$, $\lVert x \rVert_{\ell^2} = 5$, $\lVert x \rVert_{\ell^\infty} = 4$입니다. $p = 4$이면 $3^4 + 4^4 = 337$이고 $4^4 = 256 < 337 < 625 = 5^4$이므로 $\lVert x \rVert_{\ell^4}$는 $4$와 $5$ 사이입니다. (5)가 말하는 대로 $p$가 커질 때 $7$, $5$, $337^{1/4}$, $4$로 줄어듭니다. 이 벡터를 자연수를 번호로 쓰는 공간에 넣으려면 셋째 좌표부터 $0$을 채우면 되고, (8)에 의해 노름은 그대로입니다.
:::

:::example[조화수열이 속하는 공간]
$x \in \mathbb{K}^{\mathbb{N}}$을 $x(n) = n^{-1}$로 정합시다. $p > 1$이면 [[p-series]]의 (1)에 의해 $\sum_{n \in \mathbb{N}} n^{-p} < \infty$이므로 $x \in \ell^p(\mathbb{N})$이고, 조화급수가 발산하므로([[harmonic-series-diverges]]) $x \notin \ell^1(\mathbb{N})$입니다. 그러므로 $\ell^1(\mathbb{N})$은 $\ell^2(\mathbb{N})$의 부분집합이지만 같지 않습니다. 또 (2)를 $p = q = 2$로 쓰면, 모든 $y \in \ell^2(\mathbb{N})$에서 $\sum_{n \in \mathbb{N}} y(n)/n$이 정해집니다. $y$의 좌표의 합 $\sum_{n \in \mathbb{N}} y(n)$은 정해지지 않을 수도 있는데($y = x$가 그렇습니다), $1/n$을 곱하면 늘 정해집니다.
:::

:::counterexample[지수 $1/2$로 쓴 같은 식]
$I = \{1, 2\}$에서 $\bigl(\sum_{s \in I} |x(s)|^p\bigr)^{1/p}$에 $p = 1/2$를 넣어 봅시다. $e_1$과 $e_2$에서의 값은 $1$이지만 $e_1 + e_2$에서의 값은 $(1 + 1)^2 = 4$입니다. $4 > 1 + 1$이므로 삼각부등식이 깨집니다. 정의에서 $p \ge 1$을 요구하는 까닭이고, $p = 1$을 따로 다룬 뒤의 증명에서는, 켤레 지수가 있고 $p - 1$이 양수라는 데에 $p > 1$이 쓰였습니다.
:::

## 확인 질문

:::check[$I$가 원소를 $n \ge 1$개 갖는 유한집합이면 $\lVert x \rVert_{\ell^1} \le \sqrt{n}\,\lVert x \rVert_{\ell^2}$인가?]
그렇습니다. (2)를 $p = q = 2$로, $x$의 자리에 값이 $|x(s)|$인 함수를, $y$의 자리에 값이 모두 $1$인 함수를 넣어 쓰면 됩니다. 뒤의 함수의 $\ell^2$ 노름이 $\sqrt{n}$입니다. $x$의 값이 모두 $1$이면 양변이 $n$으로 같으므로 $\sqrt{n}$을 더 줄일 수 없습니다. 번호가 무한히 많으면 이런 상수가 없습니다. $n$개의 번호에서 $1$이고 나머지에서 $0$인 함수를 보면 상수가 모든 $n$에서 $\sqrt{n}$ 이상이어야 합니다.
:::

:::check[$1 < p < \infty$이고 $x \in \ell^p(I)$일 때, $\sum_{s \in I} x(s)\,y(s)$가 $\lVert x \rVert_{\ell^p}$와 같고 $\lVert y \rVert_{\ell^q} = 1$인 $y$가 있는가? ($x \ne 0$, $q$는 $p$의 켤레 지수)]
있습니다. $N = \lVert x \rVert_{\ell^p}$로 두고, $x(s) \ne 0$이면 $y(s) = N^{1-p} |x(s)|^{p-2}\,\overline{x(s)}$, 아니면 $y(s) = 0$으로 정합니다. $x(s)\,y(s) = N^{1-p} |x(s)|^p$이므로 합은 $N^{1-p} N^p = N$입니다. $(p - 1)q = p$이므로 $|y(s)|^q = N^{-p} |x(s)|^p$이고 그 합은 $1$입니다. 횔더 부등식의 등호가 이루어지는 짝입니다.
:::
