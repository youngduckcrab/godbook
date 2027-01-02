---
title: 열린집합의 𝐋² 공간
title_en: The Space L² of an Open Set
aliases: [L² 공간, 열린집합의 L² 공간, 제곱적분가능한 함수가 주는 원소, L² space of an open set]
kind: definition
field: functional-analysis
msc: ["46E30", "46C05"]
level: undergrad
summary: 콤팩트 집합 밖에서 0 인 연속함수의 공간에 적분 내적을 주고 완비화하여 열린집합마다 힐베르트 공간 𝐋² 를 정한다. 제곱적분가능한 함수가 이 공간의 원소를 하나씩 준다는 것, 부피가 0 인 부분을 빼도 같은 공간이라는 것, 가분이고 무한차원이라는 것을 증명한다.
requires: [square-integrable-functions-on-an-open-set, integral-on-an-open-set, completion-of-an-inner-product-space, hilbert-space, riesz-representation-in-hilbert-space, separable-normed-space, separable-hilbert-space-has-a-basis, cantor-complete-metric-space, bounded-linear-operator, orthonormal-family, null-set-in-rn, null-sets-and-content-zero, set-of-content-zero, continuous-on-compact-is-uniformly-continuous, closed-box-in-rn, partition-of-a-box, rationals-are-countable, normed-space, dense-subset, sum-over-a-finite-set, geometric-series, square-integral-completion, banach-space]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "2.1 Function spaces, Lebesgue spaces (p.13)"
    checked: original
    note: "출처의 L²(Ω) 는 가측함수의 공간에서 거의 어디서나 같은 함수를 같은 것으로 본 것이고, 힐베르트 공간이라는 것은 증명 없이 적는다. 이 항목은 측도를 쓰지 않고 C_c(Ω) 의 완비화로 정하므로 정의가 다르다. 두 공간이 같다는 것은 진술하지 않는다. 진술의 (1)–(4)와 증명은 이 정의에 맞추어 새로 썼다."
  - ref: arcozzi-functional-analysis
    loc: "2.1.2 L² as a Hilbert space (p.41)"
    checked: original
    note: "출처의 L² 도 르베그 측도로 정한 공간이다. 완비화로 정하는 방식은 닫힌구간의 경우에 '적분 내적을 준 연속함수의 공간의 완비화'가 쓴 것과 같고, 이 항목은 그것을 ℝⁿ 의 열린집합으로 옮긴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega$는 $\mathbb{R}^n$의 열린집합이다. $\Omega$는 공집합이어도 되고 유계가 아니어도 된다. $\mathcal{R}^2(\Omega)$, $C_c(\Omega)$, $\langle f, g \rangle_\Omega = \int_\Omega fg$, $\lVert f \rVert_\Omega$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이고, 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 (6)의 것이다. $\mathbb{R}^n$의 영집합은 [[null-set-in-rn|ℝⁿ 의 영집합]]의 것이다. 이 강의의 스칼라는 실수이다. 힐베르트 공간은 [[hilbert-space|힐베르트 공간]], 완비화는 [[completion-of-an-inner-product-space|내적공간의 완비화]], 가분은 [[separable-normed-space|가분 노름공간]]의 것이다.

**공간 $\mathbf{L}^2(\Omega)$.** 내적 $\langle \cdot, \cdot \rangle_\Omega$를 준 내적공간 $C_c(\Omega)$의 완비화 하나를 정해 $(\mathbf{L}^2(\Omega), J_\Omega)$로 쓴다. 곧 $\mathbf{L}^2(\Omega)$는 실수 위의 힐베르트 공간이고, $J_\Omega : C_c(\Omega) \to \mathbf{L}^2(\Omega)$는 내적을 보존하는 선형사상이며 그 상은 조밀하다. $\mathbf{L}^2(\Omega)$의 내적과 노름은 $\langle \cdot, \cdot \rangle$, $\lVert \cdot \rVert$로 쓴다. 내적공간의 완비화의 (2)에 의해 두 완비화는 $J_\Omega$를 지키는 하나뿐인 내적을 보존하는 선형 전단사로 이어지므로, 아래의 진술은 어느 완비화로 읽어도 참이다. $\mathbf{L}^2(\Omega)$의 원소는 이 완비화의 벡터이고, $\Omega$ 위의 함수라고 부르지 않는다.

1. (함수가 주는 원소) 모든 $f \in \mathcal{R}^2(\Omega)$에 대하여
   $$
   \langle J_\Omega f, J_\Omega \varphi \rangle = \int_\Omega f\varphi \quad (\varphi \in C_c(\Omega))
   $$
   인 $\mathbf{L}^2(\Omega)$의 원소 $J_\Omega f$가 정확히 하나 있다. $f \in C_c(\Omega)$이면 이것은 앞의 $J_\Omega f$와 같다. 이렇게 늘인 $J_\Omega : \mathcal{R}^2(\Omega) \to \mathbf{L}^2(\Omega)$는 선형이고, 모든 $f, g \in \mathcal{R}^2(\Omega)$에서
   $$
   \begin{gathered}
   \langle J_\Omega f, J_\Omega g \rangle = \int_\Omega fg, \\
   \lVert J_\Omega f \rVert = \lVert f \rVert_\Omega
   \end{gathered}
   $$
   이다. $J_\Omega f$를 **$f$가 주는 원소**라 한다.
2. (같은 원소를 주는 함수) $f, g \in \mathcal{R}^2(\Omega)$라 하자.
   - (i) $J_\Omega f = J_\Omega g$인 것은 정확히 $\int_\Omega (f - g)^2 = 0$일 때이다.
   - (ii) $E \subseteq \Omega$이고, $\Omega$에 포함되는 모든 비퇴화 닫힌 상자 $R$에서 $E \cap R$이 $\mathbb{R}^n$의 영집합이며, $\Omega - E$의 모든 점에서 $f(x) = g(x)$이면 $J_\Omega f = J_\Omega g$이다. $E$의 부피가 $0$이거나 $E$가 $\Omega$에서 뺄 수 있는 집합이면 이 조건이 성립한다.
   - (iii) $J_\Omega f = J_\Omega g$이면, $f$와 $g$가 모두 연속인 $\Omega$의 모든 점 $x$에서 $f(x) = g(x)$이다. 특히 $f$와 $g$가 $\Omega$에서 연속이고 $J_\Omega f = J_\Omega g$이면 $f = g$이다.
3. (뺄 수 있는 집합) $N$이 $\Omega$에서 뺄 수 있는 집합이라 하자.
   - (i) 모든 $f \in \mathcal{R}^2(\Omega - N)$에 대하여, 모든 $\varphi \in C_c(\Omega)$에서 $\langle J_\Omega f, J_\Omega \varphi \rangle = \int_{\Omega - N} f\varphi$인 $\mathbf{L}^2(\Omega)$의 원소 $J_\Omega f$가 정확히 하나 있다. $f, g \in \mathcal{R}^2(\Omega - N)$이면 $\langle J_\Omega f, J_\Omega g \rangle = \int_{\Omega - N} fg$이다.
   - (ii) $F \in \mathcal{R}^2(\Omega)$이면 $F$를 $\Omega - N$으로 제한한 함수가 주는 원소는 (1)의 $J_\Omega F$와 같다. $N'$도 $\Omega$에서 뺄 수 있는 집합이고 $N \subseteq N'$이면, $f \in \mathcal{R}^2(\Omega - N)$을 $\Omega - N'$으로 제한한 함수가 주는 원소는 $J_\Omega f$와 같다.
   - (iii) 모든 $f \in \mathcal{R}^2(\Omega - N)$에서 $\iota(J_{\Omega - N} f) = J_\Omega f$인 연속 사상 $\iota : \mathbf{L}^2(\Omega - N) \to \mathbf{L}^2(\Omega)$가 정확히 하나 있고, $\iota$는 내적을 보존하는 선형 전단사이다.
4. (공간의 크기, 벡터)
   - (i) $\mathbf{L}^2(\Omega)$는 가분이다.
   - (ii) $\Omega = \emptyset$이면 $\mathbf{L}^2(\Omega) = \{0\}$이다. $\Omega \ne \emptyset$이면 $\mathbf{L}^2(\Omega)$는 무한차원이고, 가산 무한인 정규직교 기저를 갖는다.
   - (iii) $m$이 자연수이면, $\mathbf{L}^2(\Omega)$의 원소의 길이 $m$인 열 $U = (U_1, \dots, U_m)$ 전체의 공간 $\mathbf{L}^2(\Omega)^m$은 내적
     $$
     \langle U, V \rangle = \sum_{j=1}^{m} \langle U_j, V_j \rangle
     $$
     으로 가분인 힐베르트 공간이다.
:::

:::english
Let $n$ be a natural number and $\Omega$ an open subset of $\mathbb{R}^n$. It may be empty and need not be bounded. The notations $\mathcal{R}^2(\Omega)$, $C_c(\Omega)$, $\langle f, g \rangle_\Omega = \int_\Omega fg$ and $\lVert f \rVert_\Omega$ are as in the entry on square-integrable functions on an open set, and negligible relatively closed subsets are as in (6) of the entry on the integral over an open set. Null sets in $\mathbb{R}^n$ are as in the corresponding entry. The scalars in this course are the real numbers. Hilbert spaces, completions and separability are as in the corresponding entries.

**The space $\mathbf{L}^2(\Omega)$.** Fix one completion of the inner product space $C_c(\Omega)$ with the inner product $\langle \cdot, \cdot \rangle_\Omega$ and write it $(\mathbf{L}^2(\Omega), J_\Omega)$. Thus $\mathbf{L}^2(\Omega)$ is a real Hilbert space, and $J_\Omega : C_c(\Omega) \to \mathbf{L}^2(\Omega)$ is a linear map that preserves the inner product and has dense image. The inner product and norm of $\mathbf{L}^2(\Omega)$ are written $\langle \cdot, \cdot \rangle$, $\lVert \cdot \rVert$. By (2) of the entry on the completion of an inner product space, any two completions are related by a unique linear bijection preserving the inner product and compatible with $J_\Omega$, so the statements below are true for whichever completion is used. The elements of $\mathbf{L}^2(\Omega)$ are vectors of this completion, and we do not call them functions on $\Omega$.

1. (The element given by a function) For every $f \in \mathcal{R}^2(\Omega)$ there is exactly one element $J_\Omega f$ of $\mathbf{L}^2(\Omega)$ with
   $$
   \langle J_\Omega f, J_\Omega \varphi \rangle = \int_\Omega f\varphi \quad (\varphi \in C_c(\Omega)).
   $$
   If $f \in C_c(\Omega)$, this is the same as the previous $J_\Omega f$. The map $J_\Omega : \mathcal{R}^2(\Omega) \to \mathbf{L}^2(\Omega)$ extended in this way is linear, and for all $f, g \in \mathcal{R}^2(\Omega)$
   $$
   \begin{gathered}
   \langle J_\Omega f, J_\Omega g \rangle = \int_\Omega fg, \\
   \lVert J_\Omega f \rVert = \lVert f \rVert_\Omega.
   \end{gathered}
   $$
   We call $J_\Omega f$ the **element given by $f$**.
2. (Functions giving the same element) Let $f, g \in \mathcal{R}^2(\Omega)$.
   - (i) $J_\Omega f = J_\Omega g$ exactly when $\int_\Omega (f - g)^2 = 0$.
   - (ii) Suppose $E \subseteq \Omega$, that $E \cap R$ is a null set in $\mathbb{R}^n$ for every nondegenerate closed box $R$ contained in $\Omega$, and that $f(x) = g(x)$ at all points of $\Omega - E$. Then $J_\Omega f = J_\Omega g$. The condition on $E$ holds if $E$ has content zero or if $E$ is a negligible relatively closed subset of $\Omega$.
   - (iii) If $J_\Omega f = J_\Omega g$, then $f(x) = g(x)$ at every point $x$ of $\Omega$ at which both $f$ and $g$ are continuous. In particular, if $f$ and $g$ are continuous on $\Omega$ and $J_\Omega f = J_\Omega g$, then $f = g$.
3. (Negligible subsets) Let $N$ be a negligible relatively closed subset of $\Omega$.
   - (i) For every $f \in \mathcal{R}^2(\Omega - N)$ there is exactly one element $J_\Omega f$ of $\mathbf{L}^2(\Omega)$ with $\langle J_\Omega f, J_\Omega \varphi \rangle = \int_{\Omega - N} f\varphi$ for all $\varphi \in C_c(\Omega)$. If $f, g \in \mathcal{R}^2(\Omega - N)$, then $\langle J_\Omega f, J_\Omega g \rangle = \int_{\Omega - N} fg$.
   - (ii) If $F \in \mathcal{R}^2(\Omega)$, the element given by the restriction of $F$ to $\Omega - N$ equals $J_\Omega F$ in (1). If $N'$ is also a negligible relatively closed subset of $\Omega$ and $N \subseteq N'$, the element given by the restriction of $f \in \mathcal{R}^2(\Omega - N)$ to $\Omega - N'$ equals $J_\Omega f$.
   - (iii) There is exactly one continuous map $\iota : \mathbf{L}^2(\Omega - N) \to \mathbf{L}^2(\Omega)$ with $\iota(J_{\Omega - N} f) = J_\Omega f$ for all $f \in \mathcal{R}^2(\Omega - N)$, and $\iota$ is a linear bijection preserving the inner product.
4. (Size of the space, vectors)
   - (i) $\mathbf{L}^2(\Omega)$ is separable.
   - (ii) If $\Omega = \emptyset$, then $\mathbf{L}^2(\Omega) = \{0\}$. If $\Omega \ne \emptyset$, then $\mathbf{L}^2(\Omega)$ is infinite-dimensional and has a countably infinite orthonormal basis.
   - (iii) If $m$ is a natural number, the space $\mathbf{L}^2(\Omega)^m$ of all sequences $U = (U_1, \dots, U_m)$ of length $m$ of elements of $\mathbf{L}^2(\Omega)$ is a separable Hilbert space with the inner product
     $$
     \langle U, V \rangle = \sum_{j=1}^{m} \langle U_j, V_j \rangle.
     $$
:::

## 직관

콤팩트 집합 밖에서 $0$인 연속함수들 사이의 거리를 제곱의 적분으로 재면, 서로 점점 가까워지는데 다가가는 곳이 비어 있는 열이 많습니다. 그 빈 곳을 모두 메운 것이 $\mathbf{L}^2(\Omega)$입니다. 측도를 쓰는 책에서는 같은 이름의 공간을 함수의 동치류로 만들지만, 이 강의는 메워 넣은 원소가 무엇인지 묻지 않고 시험해 볼 수 있는 것만 씁니다. 원소 $u$에 대해 물을 수 있는 것은 $\varphi$마다의 내적 $\langle u, J_\Omega \varphi \rangle$입니다.

불연속인 함수나 경계 가까이에서 커지는 함수도 제곱적분가능하면 원소를 하나 줍니다. 이때 함수의 작은 차이는 잊힙니다. 곡선 위의 값을 바꾸거나 점을 몇 개 빼도 같은 원소가 나옵니다. 그래서 "원소 $u$의 점 $p$에서의 값"은 뜻이 없습니다. 거꾸로, 모든 원소가 함수에서 오지는 않습니다. 아래의 반례에 그런 원소가 하나 있습니다.

## 증명

:::idea
$f$를 직접 어림하는 열을 고르는 대신, $\varphi$를 $\int_\Omega f\varphi$로 보내는 범함수를 리스 표현 정리로 벡터로 바꾼다. 노름이 맞는다는 것은 $f$를 $C_c(\Omega)$의 원소로 어림해서 확인한다. (3)은 $\Omega - N$에서도 같은 어림이 된다는 것에서 나온다.
:::

:::hint
(1)에서 $f$가 주는 벡터와 $\varphi$가 주는 벡터의 차는 $f - \varphi$가 주는 벡터이고, 그 노름은 $\lVert f - \varphi \rVert_\Omega$ 이하이다.
:::

:::hint
(4)의 (i)에서 닫힌 상자를 정하는 두 점은 $\mathbb{R}^{2n}$의 점 하나로 볼 수 있다. $\mathbb{R}^{2n}$에는 조밀한 수열이 있다.
:::

:::proof
제곱적분가능한 함수의 번호를 "제곱 (1)", 열린집합 위의 적분의 번호를 "적분 (1)"처럼 적는다.

**준비.** $N$이 $\Omega$에서 뺄 수 있는 집합이고 $f \in \mathcal{R}^2(\Omega - N)$이라 하자($N = \emptyset$이어도 된다). $\varphi \in C_c(\Omega)$이면 적분 (6)의 (ii)에 의해 $\varphi|_{\Omega - N} \in \mathcal{R}^2(\Omega - N)$이고 그 크기는 $\lVert \varphi \rVert_\Omega$이다. 제곱 (1)에 의해
$$
\Bigl|\int_{\Omega - N} f\varphi\Bigr| \le \lVert f \rVert_{\Omega - N}\, \lVert \varphi \rVert_\Omega
$$
이므로, $\varphi$를 $\int_{\Omega - N} f\varphi$로 보내는 사상은 $C_c(\Omega)$ 위의 유계 범함수이다. 내적공간의 완비화의 (3)에 의해 이것은 $\mathbf{L}^2(\Omega)$ 위의 작용소 노름이 $\lVert f \rVert_{\Omega - N}$ 이하인 유계 범함수로 늘어나고, [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (2)에 의해 모든 $\varphi \in C_c(\Omega)$에서
$$
\langle \Lambda f, J_\Omega \varphi \rangle = \int_{\Omega - N} f\varphi
$$
인 $\Lambda f \in \mathbf{L}^2(\Omega)$가 있고 $\lVert \Lambda f \rVert \le \lVert f \rVert_{\Omega - N}$이다. $J_\Omega(C_c(\Omega))$가 조밀하고 내적이 연속이므로 이런 원소는 하나뿐이다. 하나뿐이라는 것에서 $\Lambda : \mathcal{R}^2(\Omega - N) \to \mathbf{L}^2(\Omega)$는 선형이다.

$\psi \in C_c(\Omega - N)$이면 $\psi$를 $\Omega$까지 $0$으로 늘인 $\widetilde{\psi}$는 제곱 (5)에 의해 $C_c(\Omega)$의 원소이고, 적분 (6)의 (ii)에 의해 $\int_{\Omega - N}\psi\varphi = \int_\Omega \widetilde{\psi}\varphi$이므로 $\Lambda\psi = J_\Omega\widetilde{\psi}$이다. 그래서 $\psi, \chi \in C_c(\Omega - N)$이면 $\langle \Lambda\psi, \Lambda\chi \rangle = \int_\Omega \widetilde{\psi}\widetilde{\chi} = \int_{\Omega - N}\psi\chi$이다.

$f, g \in \mathcal{R}^2(\Omega - N)$이고 $0 < \varepsilon \le 1$이라 하자. 제곱 (3)을 열린집합 $\Omega - N$에 써서 $\lVert f - \psi \rVert_{\Omega - N} < \varepsilon$, $\lVert g - \chi \rVert_{\Omega - N} < \varepsilon$인 $\psi, \chi \in C_c(\Omega - N)$을 잡는다. $\lVert \Lambda f - \Lambda\psi \rVert < \varepsilon$이고 $g$, $\chi$에서도 그렇다. [[hilbert-space|힐베르트 공간]]의 (5)의 부등식을 두 내적에 쓰면 $\langle \Lambda f, \Lambda g \rangle$와 $\langle \Lambda\psi, \Lambda\chi \rangle$의 차, $\int_{\Omega - N} fg$와 $\int_{\Omega - N}\psi\chi$의 차가 모두 $\varepsilon(\lVert f \rVert_{\Omega - N} + \lVert g \rVert_{\Omega - N} + 1)$ 이하이다. $\varepsilon$은 얼마든지 작게 잡을 수 있으므로
$$
\langle \Lambda f, \Lambda g \rangle = \int_{\Omega - N} fg
$$
이다.

**(1).** 준비에서 $N = \emptyset$으로 두고 $J_\Omega f = \Lambda f$라 한다. $f \in C_c(\Omega)$이면 처음의 $J_\Omega f$도 같은 식을 만족하므로 하나뿐이라는 것에 의해 둘이 같다.

**(2).** (i)은 $\lVert J_\Omega f - J_\Omega g \rVert^2 = \int_\Omega (f - g)^2$에서 나온다. (ii) $(f - g)^2$은 $\Omega - E$에서 $0$이므로 적분 (6)의 (iv)에 의해 $\int_\Omega (f - g)^2 = 0$이다. 부피가 $0$인 집합은 [[null-sets-and-content-zero|부피가 0 인 집합과 영집합]]의 (1)에 의해 영집합이고, 영집합의 부분집합은 영집합이므로 마지막 문장이 성립한다. (iii) $f - g$는 그런 점에서 연속이므로 제곱 (2)에서 나온다.

**(3).** (i) 준비의 $\Lambda f$를 $J_\Omega f$로 쓴 것이다. (ii) $F \in \mathcal{R}^2(\Omega)$이면 적분 (6)의 (ii)에 의해 $\int_{\Omega - N} F\varphi = \int_\Omega F\varphi$이므로 두 원소는 같은 식을 만족한다. $N \subseteq N'$이면 적분 (6)의 (i)에 의해 $N' \cap (\Omega - N)$은 $\Omega - N$에서 뺄 수 있는 집합이므로 $\int_{\Omega - N'} f\varphi = \int_{\Omega - N} f\varphi$이고, 역시 같은 식을 만족한다.

(iii) $\Lambda$를 $C_c(\Omega - N)$으로 제한한 사상은 내적을 보존하는 선형사상이다. 그 상은 조밀하다. $\varphi \in C_c(\Omega)$와 $\varepsilon > 0$에 대하여 $\lVert \varphi|_{\Omega - N} - \psi \rVert_{\Omega - N} < \varepsilon$인 $\psi \in C_c(\Omega - N)$을 잡으면, (ii)에 의해 $J_\Omega\varphi = \Lambda(\varphi|_{\Omega - N})$이므로 $\lVert J_\Omega\varphi - \Lambda\psi \rVert < \varepsilon$이기 때문이다. 그러므로 $\mathbf{L}^2(\Omega)$와 이 제한의 쌍은 $C_c(\Omega - N)$의 완비화이다. 내적공간의 완비화의 (2)에 의해 모든 $\psi \in C_c(\Omega - N)$에서 $\iota(J_{\Omega - N}\psi) = \Lambda\psi$인 연속 사상 $\iota$가 정확히 하나 있고, $\iota$는 내적을 보존하는 선형 전단사이다. $f \in \mathcal{R}^2(\Omega - N)$이면 $f$에 $\varepsilon$만큼 가까운 $\psi$에 대하여 $\iota(J_{\Omega - N}f)$와 $\Lambda f$는 모두 $\Lambda\psi$에서 $\varepsilon$ 안에 있다. 따라서 둘은 같다.

**(4).** (i) $\Omega = \emptyset$이면 $C_c(\Omega)$는 영공간이므로 $\mathbf{L}^2(\Omega) = \{0\}$이고 가분이다. $\Omega \ne \emptyset$이라 하자. 가분 노름공간의 (8)에 의해 $\mathbb{R}^{2n}$에 조밀한 수열 $s$가 있다. $s(k)$의 앞의 $n$개의 좌표로 된 점을 $a$, 뒤의 $n$개로 된 점을 $b$라 하자. 모든 $i$에서 $a_i < b_i$이고 $a$와 $b$가 정하는 닫힌 상자 $B_k$가 $\Omega$에 포함되면 $v_k = J_\Omega\chi_{B_k}$로, 아니면 $v_k = 0$으로 둔다. $\chi_{B_k}$는 제곱 (4)의 (ii)와 (iii)에 의해 $\mathcal{R}^2(\Omega)$의 원소이다.

가분 노름공간의 (7)에 의해, $v_k$들의 일차결합으로 모든 원소를 얼마든지 가깝게 어림할 수 있음을 보이면 된다. $J_\Omega(C_c(\Omega))$가 조밀하므로 $\varphi \in C_c(\Omega)$와 $\varepsilon > 0$에 대하여 $J_\Omega\varphi$를 어림하면 충분하다. 적분 (1)의 (ii)에 의해 $\varphi$는 어떤 $E_m(\Omega)$ 밖에서 $0$이다. $\varphi$는 콤팩트 집합 $E_m(\Omega)$ 위에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로, $E_m(\Omega)$를 이루는 작은 상자들을 더 잘게 등분하여, 내부가 서로 만나지 않는 비퇴화 닫힌 상자 $S_1, \dots, S_p$로 $E_m(\Omega) = S_1 \cup \dots \cup S_p$이고 각 $S_l$의 두 점에서의 $\varphi$의 값의 차가 $\varepsilon$ 이하이게 할 수 있다. ($E_m(\Omega) = \emptyset$이면 $\varphi = 0$이므로 할 일이 없다.) $S_l$의 한 꼭짓점에서의 값을 $c_l$이라 하고 $h = \sum_{l=1}^{p} c_l \chi_{S_l}$로 둔다. 부피가 $0$인 집합, 곧 $S_l$들의 경계의 합집합 밖에서 $|\varphi - h| \le \varepsilon \chi_{E_m(\Omega)}$이므로 $\lVert J_\Omega\varphi - J_\Omega h \rVert^2 \le \varepsilon^2 \operatorname{vol}(E_m(\Omega))$이다.

이제 $S_l$마다 $\lVert J_\Omega\chi_{S_l} - v_k \rVert$가 작은 $k$를 찾는다. $S_l$을 정하는 두 점이 $c$, $d$이고 $\delta > 0$이 가장 짧은 변의 길이의 $\frac{1}{4}$보다 작다고 하자. $s$는 조밀하므로 모든 $i$에서 $c_i < a_i < c_i + \delta$, $d_i - \delta < b_i < d_i$인 $(a, b) = s(k)$가 있다. 이때 $B_k \subseteq S_l \subseteq \Omega$이고
$$
\lVert J_\Omega\chi_{S_l} - v_k \rVert^2 = \operatorname{vol}(S_l) - \operatorname{vol}(B_k)
$$
이며, 부피는 변의 길이의 곱이므로 $\delta$를 작게 잡으면 오른쪽은 얼마든지 작다. $l$은 유한 개이므로 $J_\Omega h$를 $v_k$들의 일차결합으로 얼마든지 가깝게 어림할 수 있다.

(ii) $\Omega \ne \emptyset$이고 $r$이 자연수라 하자. $\Omega$는 비퇴화 닫힌 상자를 포함하고, 그것을 $r$등분한 분할에서 서로 다른 작은 상자 $r$개를 고를 수 있다. 각 작은 상자의 내부에 콤팩트 집합 밖에서 $0$이고 $0$이 아닌 연속함수를 하나씩 두면(제곱 (3)의 증명의 $\tau_l$과 같은 꼴), 두 함수의 곱은 $0$이다. 그것들이 주는 $r$개의 원소는 $0$이 아니고 서로 직교하므로 일차독립이다. $r$은 아무 자연수이므로 무한차원이다. 기저는 (i)과 [[separable-hilbert-space-has-a-basis|정규직교 기저의 존재]]의 (2)와 (4)에서 나온다.

(iii) 내적의 조건은 성분마다의 조건에서 나온다. 완비와 가분은 $m$에 대한 귀납법으로 보인다. $m = 1$이면 $\mathbf{L}^2(\Omega)$ 자신이다. $\mathbf{L}^2(\Omega)^{m+1}$은 앞의 $m$개의 성분과 마지막 성분으로 나누어 $\mathbf{L}^2(\Omega)^m$과 $\mathbf{L}^2(\Omega)$의 곱집합과 전단사로 대응한다. 두 성분의 노름이 $\alpha$, $\beta$이면 내적의 노름은 $\sqrt{\alpha^2 + \beta^2}$이고 이것은 $\max\{\alpha, \beta\}$ 이상 $2\max\{\alpha, \beta\}$ 이하이므로, 이 대응은 최대 거리에 대하여 양쪽으로 립시츠이다. 따라서 [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (9)와 (8)에 의해 칸토어 완비, 곧 힐베르트 공간이고, 가분 노름공간의 (6)과 (3)의 (i)에 의해 가분이다.
:::

## 예시와 반례

:::example[원 위의 값은 보이지 않는다]
$\Omega = B(0, 2) \subseteq \mathbb{R}^2$에서 $f$를 $\lVert x \rVert < 1$이면 $3$, $\lVert x \rVert > 1$이면 $1$, $\lVert x \rVert = 1$이면 $c$라 합시다. 원은 부피가 $0$이므로 (2)의 (ii)에 의해 $J_\Omega f$는 $c$에 따르지 않습니다. (3)의 말로 하면, 원 위에서 값을 정하지 않은 함수도 $\mathbf{L}^2(\Omega)$의 원소를 하나 줍니다. 어느 경우에나 $\lVert J_\Omega f \rVert = \sqrt{12\pi}$입니다.
:::

:::example[한 점에서 유계가 아닌 함수]
$\Omega = B(0, 1) \subseteq \mathbb{R}^2$이고 $N = \{0\}$이라 합시다. $f(x) = \ln\frac{1}{\lVert x \rVert}$은 $\Omega - N$에서 연속이고
$$
\begin{aligned}
\int_{\Omega - N} f^2 &= 2\pi \int_0^1 r(\ln r)^2\,dr \\
&= \frac{\pi}{2}
\end{aligned}
$$
이므로 $f \in \mathcal{R}^2(\Omega - N)$입니다. $0$에서의 값을 어떻게 정해도 $f$는 $0$을 품는 상자에서 유계가 아니어서 $\mathcal{R}^2(\Omega)$의 원소가 되지 않습니다. 그러나 (3)에 의해 노름이 $\sqrt{\pi/2}$인 $\mathbf{L}^2(\Omega)$의 원소 $J_\Omega f$는 하나 정해집니다.
:::

:::counterexample[어떤 함수도 주지 않는 원소]
$\Omega = (0, 1)$이고 $q_1, q_2, \dots$가 $(0, 1)$의 유리수를 [[rationals-are-countable|늘어놓은 것]]이라 합시다. $h_k(x) = |x - q_k|^{-1/4}$은 $\Omega - \{q_k\}$에서 연속이고 $\int_\Omega |x - q_k|^{-1/2}\,dx = 2\sqrt{q_k} + 2\sqrt{1 - q_k} \le 2\sqrt{2}$이므로, (3)에 의해 노름이 $2$보다 작은 원소 $J_\Omega h_k$가 있습니다. $2^{-k}J_\Omega h_k$의 급수는 노름의 급수가 수렴하므로 $\mathbf{L}^2(\Omega)$의 어떤 원소 $w$로 수렴합니다.

$w = J_\Omega f$인 $f \in \mathcal{R}^2(\Omega)$가 있다고 합시다. $f$는 상자마다 적분가능하므로 $[\frac{1}{4}, \frac{3}{4}]$에서 $|f| \le M$인 실수 $M > 0$이 있습니다. $q_k \in (\frac{1}{4}, \frac{3}{4})$인 $k$를 하나 잡습니다. $h_k$는 $q_k$에 가까워지면 한없이 커지므로, $q_k$를 품고 $[\frac{1}{4}, \frac{3}{4}]$에 포함되는 작은 열린구간의 $q_k$가 아닌 점에서는 $2^{-k}h_k \ge 2M$입니다. 그 구간 안의 콤팩트 집합 밖에서 $0$이고 $0$이 아닌 $\varphi \ge 0$을 $C_c(\Omega)$에서 잡으면, 급수의 다른 항들은 $\varphi$와의 내적이 $0$ 이상이므로
$$
\begin{aligned}
M\int_\Omega \varphi &\ge \int_\Omega f\varphi = \langle w, J_\Omega\varphi \rangle \\
&\ge 2M\int_\Omega \varphi > 0
\end{aligned}
$$
입니다. 이것은 모순입니다. 그러므로 $J_\Omega : \mathcal{R}^2(\Omega) \to \mathbf{L}^2(\Omega)$는 전사가 아닙니다. 뺄 수 있는 집합 $N$을 빼도 마찬가지입니다. $\Omega - N$은 비퇴화 닫힌구간을 포함하고 그 안에도 유리수가 있으므로, $[\frac{1}{4}, \frac{3}{4}]$ 대신 그 구간으로 같은 논증을 하면 $w = J_\Omega f$인 $f \in \mathcal{R}^2(\Omega - N)$도 없습니다.
:::

:::counterexample[연속점이 아닌 곳의 값]
$\Omega = (-1, 1)$에서 $f$를 $x < 0$이면 $0$, $x \ge 0$이면 $1$이라 하고 $g$를 $x \le 0$이면 $0$, $x > 0$이면 $1$이라 합시다. $f$와 $g$는 $0$에서만 다르므로 $J_\Omega f = J_\Omega g$이지만 $f(0) \ne g(0)$입니다. (2)의 (iii)에서 두 함수가 그 점에서 연속이라는 가정을 뺄 수 없습니다.
:::

:::remark[닫힌구간의 𝐋² 와의 관계]
[[square-integral-completion|적분 내적을 준 연속함수의 공간의 완비화]]의 $\mathbf{L}^2([a, b])$는 닫힌구간 위의 모든 연속함수의 공간을 완비화한 것이고, 이 항목의 $\mathbf{L}^2((a, b))$는 양 끝 가까이에서 $0$인 연속함수의 공간을 완비화한 것입니다. 이 강의에서는 $\mathbf{L}^2$와 $J$에 언제나 열린집합을 밝혀 씁니다.
:::

## 확인 질문

:::check[$\Omega$에서 연속이고 제곱적분가능한 두 함수 $f$, $g$가 모든 $\varphi \in C_c(\Omega)$에서 $\int_\Omega f\varphi = \int_\Omega g\varphi$를 만족하면 $f = g$인가?]
그렇습니다. (1)의 식에 의해 $J_\Omega f$와 $J_\Omega g$는 모든 $J_\Omega\varphi$와의 내적이 같으므로 같은 원소이고, 두 함수가 모두 연속이므로 (2)의 (iii)에 의해 모든 점에서 같습니다.
:::

:::check[$\Omega = B(0, 1) \subseteq \mathbb{R}^2$에서 선분 하나를 뺀 열린집합을 $\Omega'$이라 하면 $\mathbf{L}^2(\Omega')$과 $\mathbf{L}^2(\Omega)$는 어떤 관계인가?]
뺀 선분과 $\Omega$의 교집합 $N$이 $\Omega$에서 뺄 수 있는 집합이면 (3)에 의해 둘은 $\iota$로 같은 공간으로 볼 수 있습니다. 닫힌 선분은 부피가 $0$인 닫힌집합이므로 그렇습니다. $\mathbf{L}^2$는 선분으로 그은 틈을 알아보지 못합니다.
:::
