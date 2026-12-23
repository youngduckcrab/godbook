---
title: 적분 내적을 준 연속함수의 공간의 완비화
title_en: Completion of the Space of Continuous Functions with the Integral Inner Product
aliases: [L² 공간(완비화), 제곱적분의 힐베르트 공간, 양 끝에서 0 인 다항함수의 조밀성, 곱셈 작용소, L² space as a completion, density of polynomials in L², multiplication operator]
kind: definition
field: functional-analysis
msc: ["46C05", "46E30", "46E15"]
level: undergrad
summary: 닫힌구간 위의 연속함수의 공간에 적분 내적을 주고 그 완비화로 힐베르트 공간 𝐋² 를 정한다. 원소가 함수가 아니라는 것을 분명히 하고, 양 끝에서 0 인 다항함수까지도 조밀하다는 것, 가분이고 무한차원이라는 것, 연속함수에서 정한 작용소의 연장, 르베그 적분과의 관계를 증명한다.
requires: [normed-space, hilbert-space, operators-on-sequence-spaces, normed-space-examples, completion-of-an-inner-product-space, extension-from-a-dense-subspace, space-of-bounded-functions-is-banach, space-of-bounded-operators, bounded-linear-operator, norms-on-finite-dimensional-spaces, orthogonal-decomposition-of-a-hilbert-space, orthonormal-family, orthonormal-basis-of-a-hilbert-space, separable-hilbert-space-has-a-basis, separable-normed-space, dense-subset, polynomial-function, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, integral-inner-product, change-of-variables, riemann-integrable-is-lebesgue-integrable, lebesgue-integrable-function, monotonicity-of-the-integral, continuous-function, injective-surjective-bijective]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "1.3.2 Fourier series (p.14); 2.1.2 L² as a Hilbert space (p.41); 2.2.3.1, Exercise 2.11 (p.48); 3.3 The dual of a Banach space, Exercise 3.8 (p.63), Exercise 3.10, 3.11 (p.64); 4.5.2.1, Theorem 4.12 의 증명 (p.115); 5장 Intermezzo의 마지막 문단 (p.117)"
    checked: original
    note: "출처의 L² 은 르베그 측도로 제곱적분가능한 함수의 공간이고, 내적은 둘째 자리에 대하여 선형인 적분이다. 이 항목은 측도를 쓰지 않고 연속함수의 공간의 완비화로 정한다. 두 공간이 같다는 것은 진술하지 않는다. Exercise 3.11 의 (i)은 Lᵖ 에서 가측함수를 곱하는 작용소의 노름을 구하는 문제이고 (5)가 같은 종류이다. Exercise 3.8 의 (ii)는 L²[0, 1] 에서 같은 것을 묻는다. Exercise 3.10 의 (ii)와 (iii)은 Lᵖ[0, 1] 과 C[0, 1] 이 가분이라는 것으로 (3)의 앞부분에 해당한다. Theorem 4.12 의 증명은 경계조건을 만족하는 두 번 연속미분가능한 함수의 공간이 L²[a, b] 에서 조밀하다는 것을 쓰면서 그 확인을 연습문제로 미룬다. 양 끝에서 0 이라는 조건일 때는 (2)의 (ii)에서 따라온다. p.117 은 C[0, 1] 에서 f 를 f(1) 로 보내는 범함수가 fₙ(x) = xⁿ 에서 늘 1 이지만 fₙ 의 L² 노름은 0 으로 간다는 것을 적는다. 반례 '한 점에서의 값을 재는 사상'과 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라 $\mathbb{K}$, 힐베르트 공간, 고른 노름 $\lVert \cdot \rVert_\infty$를 준 $C([a, b], \mathbb{K})$는 [[normed-space|노름공간]], [[hilbert-space|힐베르트 공간]], [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 것이다. 유니터리 사상의 뜻은 [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 것이다. $a < b$는 실수이다. $C([a, b], \mathbb{K})$의 내적
$$
\langle f, g \rangle = \int_a^b f(t)\, \overline{g(t)}\, dt
$$
와 노름 $\lVert f \rVert$, $\lVert f \rVert_{L^1}$은 [[normed-space-examples|노름공간의 예]]의 것이다. 다항함수는 [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 (5)의 $p_k$들의 $\mathbb{K}$ 위의 일차결합을 뜻한다. $\mathbb{K} = \mathbb{R}$이면 이것은 [[polynomial-function|다항함수]]를 $[a, b]$로 제한한 것이다.

**공간 $\mathbf{L}^2([a, b])$.** 위의 내적을 준 내적공간 $C([a, b], \mathbb{K})$에는 [[completion-of-an-inner-product-space|완비화]]가 있다. 그 하나를 정해 $(\mathbf{L}^2([a, b]), J)$로 쓴다. 곧 $\mathbf{L}^2([a, b])$는 $\mathbb{K}$ 위의 힐베르트 공간이고
$$
J : C([a, b], \mathbb{K}) \to \mathbf{L}^2([a, b])
$$
는 내적을 보존하는 선형사상이며 그 상은 조밀하다. 스칼라를 밝혀야 할 때는 $\mathbf{L}^2([a, b], \mathbb{K})$로 쓴다. 내적공간의 완비화의 (2)에 의해 두 완비화는 $J$를 지키는 하나뿐인 전사인 유니터리 사상으로 이어지므로, 아래의 진술은 어느 완비화로 읽어도 참이다. $\mathbf{L}^2([a, b])$의 원소는 이 완비화의 벡터이고, $[a, b]$ 위의 함수라고 부르지 않는다.

1. (고른 노름과의 비교) 모든 $f \in C([a, b], \mathbb{K})$에서
   $$
   \lVert Jf \rVert = \lVert f \rVert \le \sqrt{b - a}\; \lVert f \rVert_\infty
   $$
   이다. $C([a, b], \mathbb{K})$에 고른 노름을 주면 $J$는 유계 작용소이고 작용소 노름은 $\sqrt{b - a}$이다. 특히 $(f_n)$이 $f$로 고르게 수렴하면 $(Jf_n)$은 $Jf$로 수렴한다. $J$는 단사이고 전사가 아니다.
2. (조밀한 부분집합) $w(t) = (t - a)(b - t)$라 하자.
   - (i) $\{Jp : p\text{는 다항함수}\}$는 $\mathbf{L}^2([a, b])$에서 조밀한 부분공간이다.
   - (ii) $\{J(wp) : p\text{는 다항함수}\}$는 $\mathbf{L}^2([a, b])$에서 조밀한 부분공간이다. $wp$는 양 끝점에서 값이 $0$인 다항함수이다. 따라서 $f(a) = f(b) = 0$인 $f \in C([a, b], \mathbb{K})$의 상 $Jf$ 전체도 조밀하다.
3. (가분, 무한차원) $\mathbf{L}^2([a, b])$는 가분이고 무한차원이다. 따라서 $\mathbf{L}^2([a, b])$에는 가산 무한인 정규직교 기저가 있고, $\mathbf{L}^2([a, b])$에서 $\ell^2(\mathbb{N})$으로 가는 전사인 유니터리 사상이 있다.
4. (연속함수에서 정한 작용소) $Y$가 $\mathbb{K}$ 위의 바나흐 공간이고 $T : C([a, b], \mathbb{K}) \to Y$가 선형이며, 어떤 실수 $c \ge 0$이 있어 모든 $f$에서 $\lVert Tf \rVert_Y \le c \lVert f \rVert$라 하자. 여기서 $\lVert f \rVert$는 적분 내적의 노름이다. 그러면 모든 $f$에서 $\widetilde{T}(Jf) = Tf$인 $\widetilde{T} \in \mathscr{L}(\mathbf{L}^2([a, b]), Y)$가 정확히 하나 있고 $\lVert \widetilde{T} \rVert_{\mathrm{op}} \le c$이다.
5. (연속함수를 곱하는 작용소) $g \in C([a, b], \mathbb{K})$이면 모든 $f \in C([a, b], \mathbb{K})$에서 $\mathsf{M}_g(Jf) = J(gf)$인 $\mathsf{M}_g \in \mathscr{L}(\mathbf{L}^2([a, b]))$가 정확히 하나 있고 $\lVert \mathsf{M}_g \rVert_{\mathrm{op}} = \lVert g \rVert_\infty$이다. [[operators-on-sequence-spaces|수열공간 위의 작용소]]의 곱셈 작용소와 같은 글자를 쓰지만 놓인 공간이 다르다.
6. (내적으로 $0$을 알아보기) $\xi \in \mathbf{L}^2([a, b])$라 하자. 모든 다항함수 $p$에서 $\langle \xi, Jp \rangle = 0$이면 $\xi = 0$이다. (2)의 $w$에 대하여 모든 다항함수 $p$에서 $\langle \xi, J(wp) \rangle = 0$이어도 $\xi = 0$이다.
7. (적분) $f \in C([a, b], \mathbb{K})$이면 $\int_a^b f = \langle Jf, J1 \rangle$이고
   $$
   \Bigl|\int_a^b f\Bigr| \le \lVert f \rVert_{L^1} \le \sqrt{b - a}\; \lVert Jf \rVert
   $$
   이다. 여기서 $1$은 값이 $1$인 상수함수이다. $\lVert f \rVert_{L^1}$과 $\lVert Jf \rVert^2 = \int_a^b |f(t)|^2\, dt$는 각각 실함수 $|f|$와 $|f|^2$의 $[a, b]$ 위의 르베그 적분([[lebesgue-integrable-function|르베그 적분가능한 함수와 그 적분]])과 같은 수이다.
8. (구간을 옮기기) $c < d$가 실수이고 $\theta(t) = c + \frac{d - c}{b - a}(t - a)$라 하자. $\mathbf{L}^2([c, d])$의 완비화 사상을 $J'$으로 쓰면, 모든 $f \in C([c, d], \mathbb{K})$에서 $U(J'f) = \sqrt{\frac{d - c}{b - a}}\; J(f \circ \theta)$인 연속 사상 $U : \mathbf{L}^2([c, d]) \to \mathbf{L}^2([a, b])$가 정확히 하나 있고, $U$는 전사인 유니터리 사상이다.
:::

:::english
The scalars $\mathbb{K}$, Hilbert spaces, and $C([a, b], \mathbb{K})$ with the uniform norm $\lVert \cdot \rVert_\infty$ are as in the entries on normed spaces, Hilbert spaces, and spaces of bounded functions. The meaning of unitary maps is as in the entry on orthonormal sets and unordered sums. Let $a < b$ be real numbers. The inner product
$$
\langle f, g \rangle = \int_a^b f(t)\, \overline{g(t)}\, dt
$$
on $C([a, b], \mathbb{K})$ and the norms $\lVert f \rVert$, $\lVert f \rVert_{L^1}$ are as in the entry on examples of normed spaces. A polynomial function means a linear combination over $\mathbb{K}$ of the functions $p_k$ in (5) of the entry on spaces of bounded functions. If $\mathbb{K} = \mathbb{R}$, this is a polynomial function restricted to $[a, b]$.

**The space $\mathbf{L}^2([a, b])$.** The inner product space $C([a, b], \mathbb{K})$ with the above inner product has a completion. Fix one and write it $(\mathbf{L}^2([a, b]), J)$. Thus $\mathbf{L}^2([a, b])$ is a Hilbert space over $\mathbb{K}$, and
$$
J : C([a, b], \mathbb{K}) \to \mathbf{L}^2([a, b])
$$
is a linear map that preserves the inner product and has dense image. When the scalars must be specified we write $\mathbf{L}^2([a, b], \mathbb{K})$. By (2) of the entry on the completion of an inner product space, any two completions are related by a unique surjective unitary map compatible with $J$, so the statements below are true for whichever completion is used. The elements of $\mathbf{L}^2([a, b])$ are vectors of this completion, and we do not call them functions on $[a, b]$.

1. (Comparison with the uniform norm) For all $f \in C([a, b], \mathbb{K})$
   $$
   \lVert Jf \rVert = \lVert f \rVert \le \sqrt{b - a}\; \lVert f \rVert_\infty.
   $$
   If $C([a, b], \mathbb{K})$ carries the uniform norm, $J$ is a bounded operator with operator norm $\sqrt{b - a}$. In particular, if $(f_n)$ converges uniformly to $f$, then $(Jf_n)$ converges to $Jf$. The map $J$ is injective and not surjective.
2. (Dense subsets) Let $w(t) = (t - a)(b - t)$.
   - (i) $\{Jp : p \text{ a polynomial function}\}$ is a dense subspace of $\mathbf{L}^2([a, b])$.
   - (ii) $\{J(wp) : p \text{ a polynomial function}\}$ is a dense subspace of $\mathbf{L}^2([a, b])$. Here $wp$ is a polynomial function with value $0$ at both endpoints. Hence the set of all $Jf$ with $f \in C([a, b], \mathbb{K})$ and $f(a) = f(b) = 0$ is also dense.
3. (Separable and infinite-dimensional) $\mathbf{L}^2([a, b])$ is separable and infinite-dimensional. Hence $\mathbf{L}^2([a, b])$ has a countably infinite orthonormal basis, and there is a surjective unitary map from $\mathbf{L}^2([a, b])$ to $\ell^2(\mathbb{N})$.
4. (Operators defined on continuous functions) Let $Y$ be a Banach space over $\mathbb{K}$ and $T : C([a, b], \mathbb{K}) \to Y$ a linear map for which there is a real number $c \ge 0$ with $\lVert Tf \rVert_Y \le c \lVert f \rVert$ for all $f$, where $\lVert f \rVert$ is the norm of the integral inner product. Then there is exactly one $\widetilde{T} \in \mathscr{L}(\mathbf{L}^2([a, b]), Y)$ with $\widetilde{T}(Jf) = Tf$ for all $f$, and $\lVert \widetilde{T} \rVert_{\mathrm{op}} \le c$.
5. (Multiplication by a continuous function) If $g \in C([a, b], \mathbb{K})$, there is exactly one $\mathsf{M}_g \in \mathscr{L}(\mathbf{L}^2([a, b]))$ with $\mathsf{M}_g(Jf) = J(gf)$ for all $f \in C([a, b], \mathbb{K})$, and $\lVert \mathsf{M}_g \rVert_{\mathrm{op}} = \lVert g \rVert_\infty$. The letter is the one used for multiplication operators in the entry on operators on sequence spaces, but the space is different.
6. (Recognizing $0$ by inner products) Let $\xi \in \mathbf{L}^2([a, b])$. If $\langle \xi, Jp \rangle = 0$ for all polynomial functions $p$, then $\xi = 0$. With $w$ as in (2), if $\langle \xi, J(wp) \rangle = 0$ for all polynomial functions $p$, then also $\xi = 0$.
7. (Integrals) If $f \in C([a, b], \mathbb{K})$, then $\int_a^b f = \langle Jf, J1 \rangle$ and
   $$
   \Bigl|\int_a^b f\Bigr| \le \lVert f \rVert_{L^1} \le \sqrt{b - a}\; \lVert Jf \rVert,
   $$
   where $1$ is the constant function with value $1$. The numbers $\lVert f \rVert_{L^1}$ and $\lVert Jf \rVert^2 = \int_a^b |f(t)|^2\, dt$ equal the Lebesgue integrals over $[a, b]$, as in the entry on Lebesgue integrable functions, of the real functions $|f|$ and $|f|^2$ respectively.
8. (Moving the interval) Let $c < d$ be real numbers and $\theta(t) = c + \frac{d - c}{b - a}(t - a)$. Write $J'$ for the map of the completion $\mathbf{L}^2([c, d])$. There is exactly one continuous map $U : \mathbf{L}^2([c, d]) \to \mathbf{L}^2([a, b])$ with $U(J'f) = \sqrt{\frac{d - c}{b - a}}\; J(f \circ \theta)$ for all $f \in C([c, d], \mathbb{K})$, and $U$ is a surjective unitary map.
:::

## 직관

두 연속함수가 얼마나 다른지를 차의 제곱의 적분으로 재면, 연속함수의 공간에는 구멍이 많습니다. 가파르게 꺾이는 연속함수들을 늘어놓으면 서로 점점 가까워지는데, 다가가는 곳이 연속함수가 아닐 수 있습니다. $\mathbf{L}^2([a, b])$는 이 구멍을 모두 메운 공간입니다.

메워 넣은 원소가 무엇인지는 이 항목이 말하지 않습니다. 측도론을 쓰는 책에서는 제곱적분가능한 함수의 동치류로 이 공간을 만들지만, 이 강의는 연속함수로 얼마든지 가깝게 어림할 수 있다는 것만 가지고 일합니다. 그래서 원소를 다루는 방법은 늘 같습니다. 연속함수에서 등식이나 부등식을 확인하고, 양쪽이 모두 연속이므로 나머지 원소에서도 성립한다고 말합니다.

원소의 한 점에서의 값은 말할 수 없습니다. 한 점 근처에서만 뾰족하게 솟은 함수는 제곱의 적분이 아주 작으므로, 한 점의 값을 마음대로 바꾸어도 노름으로는 알아챌 수 없기 때문입니다. (2)의 (ii)가 이것을 보여 줍니다. 양 끝에서 값이 $0$인 함수만으로도 모든 원소에 다가갈 수 있으므로, 끝점의 값은 $\mathbf{L}^2([a, b])$에서 뜻을 갖지 않습니다.

## 증명

:::idea
조밀성은 고른 어림에서 온다. 양 끝에서 $0$이라는 조건은 $f$에 $\frac{w}{w + \delta}$를 곱해 얻는다. 이 인수는 끝점에서 $0$이고 끝점에서 떨어진 곳에서는 $1$에 가깝다.
:::

:::hint
(2)의 (ii)에서 $0 < \eta < \frac{b - a}{2}$이고 $t \in [a + \eta, b - \eta]$이면 $w(t) \ge \frac{\eta(b - a)}{2}$이다. $\delta = \eta^2$으로 잡아 보라.
:::

:::hint
(3)에서 $\mathbf{L}^2([a, b])$가 유한차원이라면 조밀한 부분공간 $J(C([a, b], \mathbb{K}))$는 어떻게 되는가?
:::

:::hint
(5)의 노름의 아래 어림에서는 $|g|$가 최댓값에 가까운 작은 구간에서만 $0$이 아닌 연속함수를 넣으라.
:::

:::proof
$V = C([a, b], \mathbb{K})$, $\ell = b - a$로 쓴다.

**(1).** 등식은 $J$가 내적을 보존하기 때문이고, 부등식은 노름공간의 예의 (1)의 (iii)이다. 값이 $1$인 상수함수에서 $\lVert J1 \rVert = \sqrt{\ell}$이고 $\lVert 1 \rVert_\infty = 1$이므로 작용소 노름은 $\sqrt{\ell}$이다. $J$는 노름을 지키므로 단사이다. $V$는 적분 내적의 노름으로 바나흐 공간이 아니므로(노름공간의 예의 (2)), 내적공간의 완비화의 (4)에 의해 $J$는 전사가 아니다.

**(2).** (i) 유계 함수의 공간의 (5)의 (ii)에 의해 $f \in V$마다 고른 노름으로 얼마든지 가까운 다항함수가 있고, (1)에 의해 그 상은 $Jf$에 얼마든지 가깝다. $J(V)$가 조밀하므로 결론이 나온다. $J$는 선형이므로 부분공간이다.

(ii) $f \in V$와 $\varepsilon > 0$을 잡고 $m = \lVert f \rVert_\infty$라 하자. $0 < \eta < \frac{\ell}{2}$인 $\eta$에 대하여 $\delta = \eta^2$으로 두고 $f_\eta = \frac{f w}{w + \delta}$라 하자. $w \ge 0$이므로 $f_\eta \in V$이고 $f - f_\eta = \frac{\delta f}{w + \delta}$이다. 이 값의 절댓값은 언제나 $m$ 이하이다. $t \in [a + \eta, b - \eta]$이면 $t - a$와 $b - t$는 모두 $\eta$ 이상이고 하나는 $\frac{\ell}{2}$ 이상이므로 $w(t) \ge \frac{\eta \ell}{2}$이고, 절댓값은 $m \cdot \frac{\eta^2}{\eta \ell / 2} = \frac{2 m \eta}{\ell}$ 이하이다. 구간을 셋으로 나누고 [[monotonicity-of-the-integral]]을 쓰면
$$
\begin{aligned}
\lVert f - f_\eta \rVert^2 &\le 2\eta\, m^2 + \ell \Bigl(\frac{2 m \eta}{\ell}\Bigr)^2 \\
&= m^2 \Bigl(2\eta + \frac{4\eta^2}{\ell}\Bigr)
\end{aligned}
$$
이다. $\eta$를 작게 잡아 이것이 $\varepsilon^2$보다 작게 한다. $\frac{f}{w + \delta} \in V$이므로 $\bigl\lVert \frac{f}{w + \delta} - p \bigr\rVert_\infty < \varepsilon'$인 다항함수 $p$가 있다. $0 \le w \le \frac{\ell^2}{4}$이므로 $\lVert f_\eta - wp \rVert_\infty \le \frac{\ell^2 \varepsilon'}{4}$이고, (1)에 의해 $\varepsilon'$을 작게 잡으면 $\lVert f_\eta - wp \rVert < \varepsilon$이다. 따라서 $\lVert Jf - J(wp) \rVert < 2\varepsilon$이고, $J(V)$가 조밀하므로 결론이 나온다. 마지막 문장은 더 큰 집합도 조밀하기 때문이다.

**(3).** $V$는 적분 내적의 노름으로 가분이므로(노름공간의 예의 (5)) 내적공간의 완비화의 (6)에 의해 $\mathbf{L}^2([a, b])$는 가분이다. $\mathbf{L}^2([a, b])$가 유한차원이면 그 부분공간 $J(V)$도 유한차원이므로 닫힌집합이고([[norms-on-finite-dimensional-spaces|유한차원 노름공간]]의 (3)), 조밀하므로 전체와 같다. 이것은 $J$가 전사가 아니라는 것과 어긋난다. 나머지는 [[separable-hilbert-space-has-a-basis|정규직교 기저의 존재]]의 (4)와 (5)이다.

**(4).** $T$는 적분 내적의 노름을 준 $V$에서 $Y$로의 유계 작용소이고 $\lVert T \rVert_{\mathrm{op}} \le c$이다. 내적공간의 완비화의 (3)을 쓴다.

**(5).** $f \in V$이면 $|g(t) f(t)| \le \lVert g \rVert_\infty |f(t)|$이므로 $\lVert gf \rVert \le \lVert g \rVert_\infty \lVert f \rVert$이다. $f$를 $J(gf)$로 보내는 사상에 (4)를 쓰면 $\mathsf{M}_g$가 정확히 하나 있고 $\lVert \mathsf{M}_g \rVert_{\mathrm{op}} \le \lVert g \rVert_\infty$이다. $g = 0$이면 등호가 성립한다. $g \ne 0$이고 $0 < \varepsilon < \lVert g \rVert_\infty$라 하자. $|g(t_0)| = \lVert g \rVert_\infty$인 $t_0$이 있고, $g$는 연속이므로 $|g|$의 값이 모두 $\lVert g \rVert_\infty - \varepsilon$보다 큰 구간 $[\alpha, \beta] \subseteq [a, b]$, $\alpha < \beta$가 있다. $[\alpha, \beta]$에서 $(t - \alpha)(\beta - t)$이고 그 밖에서 $0$인 함수 $f$는 $V$의 영벡터가 아닌 원소이고, 모든 $t$에서 $|g(t) f(t)| \ge (\lVert g \rVert_\infty - \varepsilon) |f(t)|$이다. 그러므로 $\lVert \mathsf{M}_g(Jf) \rVert \ge (\lVert g \rVert_\infty - \varepsilon) \lVert Jf \rVert$이고 $\lVert \mathsf{M}_g \rVert_{\mathrm{op}} \ge \lVert g \rVert_\infty - \varepsilon$이다.

**(6).** 조밀한 부분집합의 직교 여공간은 $\{0\}$이다([[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (5)). (2)의 두 부분공간에 쓴다.

**(7).** 첫 등식은 내적의 정의이다. 첫 부등식은 실함수에서는 [[monotonicity-of-the-integral]]의 (5)이고 복소수값 함수에서는 [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (3)이며, 둘째 부등식은 노름공간의 예의 (1)의 (iii)이다. $|f|$와 $|f|^2$은 연속인 실함수이므로 리만 적분가능하고, [[riemann-integrable-is-lebesgue-integrable|리만 적분가능한 함수의 르베그 적분]]의 (2)에 의해 두 적분은 같다.

**(8).** $W = C([c, d], \mathbb{K})$, $k = \frac{d - c}{b - a}$라 하고 $S : W \to V$를 $Sf = \sqrt{k}\,(f \circ \theta)$로 정한다. $f, g \in W$이면 [[change-of-variables|치환적분]]의 (3)을 실수부와 허수부에 써서
$$
\begin{aligned}
\langle Sf, Sg \rangle &= \int_a^b k\, f(\theta(t))\, \overline{g(\theta(t))}\, dt \\
&= \int_c^d f(x)\, \overline{g(x)}\, dx
\end{aligned}
$$
이다. $\theta : [a, b] \to [c, d]$는 연속인 전단사이고 역함수도 일차함수이므로 $S$는 전사이다. 따라서 $(\mathbf{L}^2([a, b]), J \circ S)$는 $W$의 완비화이다. 내적공간의 완비화의 (2)에 의해 $U \circ J' = J \circ S$인 연속 사상 $U$가 정확히 하나 있고, $U$는 내적을 보존하는 선형 전단사이다.
:::

## 예시와 반례

:::example[계단 모양을 어림하는 연속함수의 극한]
$[-1, 1]$에서 $f_n(t)$를 $t \le -\frac{1}{n}$이면 $-1$, $|t| \le \frac{1}{n}$이면 $nt$, $t \ge \frac{1}{n}$이면 $1$이라 합시다. $n < m$이면 $f_n$과 $f_m$은 $|t| < \frac{1}{n}$에서만 다르고 그 차의 절댓값은 $1$ 이하이므로 $\lVert Jf_n - Jf_m \rVert^2 \le \frac{2}{n}$입니다. $(Jf_n)$은 코시 수열이므로 어떤 $\xi \in \mathbf{L}^2([-1, 1])$로 수렴합니다. $g \in C([-1, 1], \mathbb{K})$이면
$$
\langle \xi, Jg \rangle = \int_0^1 \overline{g(t)}\, dt - \int_{-1}^0 \overline{g(t)}\, dt
$$
입니다.

$\xi = Jf$인 연속함수 $f$는 없습니다. 있다면 $0 < c < 1$일 때 $\frac{1}{n} \le c$인 모든 $n$에서 $\int_c^1 |f - 1|^2 \le \lVert f - f_n \rVert^2$이고 오른쪽은 $0$으로 수렴하므로, $f$는 $(0, 1]$에서 $1$입니다. 같은 까닭으로 $[-1, 0)$에서 $-1$이어서 $0$에서 연속일 수 없습니다.
:::

:::example[계산할 수 있는 거리]
$[0, 1]$에서 $f(t) = 1$에 가장 가까운 $\alpha\, w$($w(t) = t(1 - t)$, $\alpha \in \mathbb{K}$)를 찾아봅시다. $\langle 1, w \rangle = \frac{1}{6}$, $\lVert w \rVert^2 = \frac{1}{30}$이므로 $\alpha = 5$이고, 거리의 제곱은 $1 - \frac{(1/6)^2}{1/30} = \frac{1}{6}$입니다. 양 끝에서 $0$이 아닌 상수함수도 (2)에 의해 $wp$ 꼴로 얼마든지 가깝게 어림할 수 있지만, $p$를 상수로만 잡으면 이 거리보다 가까워질 수 없습니다.
:::

:::counterexample[한 점에서의 값을 재는 사상]
$V = C([a, b], \mathbb{K})$에서 $f$를 $f(a)$로 보내는 사상은 고른 노름으로는 유계이지만 적분 내적의 노름으로는 유계가 아닙니다. $\frac{1}{n} \le b - a$인 자연수 $n$에 대하여 $f_n(t) = \max\{0, 1 - n(t - a)\}$라 하면 $f_n(a) = 1$이고 $\lVert f_n \rVert^2 = \frac{1}{3n}$입니다. 그래서 (4)를 쓸 수 없고, "$\mathbf{L}^2([a, b])$의 원소의 $a$에서의 값"은 이 길로 정해지지 않습니다.
:::

:::counterexample[적분 노름으로는 수렴하지만 고르게 수렴하지 않는 열]
위의 $f_n$에서 $\lVert Jf_n \rVert$은 $0$으로 수렴하지만 모든 $n$에서 $\lVert f_n \rVert_\infty = 1$입니다. (1)의 "고르게 수렴하면"의 거꾸로는 성립하지 않습니다.
:::

## 확인 질문

:::check[(2)의 (ii)에서 $w$ 대신 $w^2$을 써도 조밀한가?]
조밀합니다. (2)의 (ii)에 의해 $J(wp)$로 어림한 뒤, 다항함수 $p$ 자신을 다시 $wq$ 꼴로 어림합니다. $\lVert wp - w \cdot wq \rVert \le \lVert w \rVert_\infty \lVert p - wq \rVert$이므로 $w^2 q$가 $wp$에 얼마든지 가까워집니다. 양 끝에서 값과 도함수가 모두 $0$인 다항함수만으로도 조밀한 것입니다.
:::

:::check[고른 노름으로 $f_n \in C([a, b], \mathbb{K})$의 급수가 $f$로 수렴하면 $J f_n$의 급수는 어떻게 되는가?]
$J$는 고른 노름에 대하여 유계 작용소이므로 $\mathbf{L}^2([a, b])$에서 $Jf_n$의 급수는 $Jf$로 수렴합니다. 따라서 $\langle Jf, Jg \rangle$를 항마다의 내적의 합으로 계산해도 됩니다.
:::
