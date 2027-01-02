---
title: 정칙 함수 계산
title_en: The Holomorphic Functional Calculus
aliases: [정칙 함수 계산, 리스–던퍼드 함수 계산, 바나흐 대수의 스펙트럼 사상 정리, holomorphic functional calculus, Riesz–Dunford calculus, spectral mapping theorem]
kind: theorem
field: functional-analysis
msc: ["46H30", "47A60"]
level: grad
summary: 바나흐 대수의 원소의 스펙트럼을 포함하는 열린집합에서 정칙인 함수에 그 원소를 대입한 값을 경로 적분으로 정한다. 경로를 어떻게 잡아도 값이 같고, 대입이 덧셈과 곱셈을 보존하며, 다항식과 멱급수에서는 보통의 대입과 같고, 스펙트럼을 함수의 값으로 옮기고, 합성과 맞는다는 것을 증명한다.
requires: [banach-algebra, spectral-radius-in-a-banach-algebra, homology-form-of-cauchy-theorem, integral-of-a-banach-valued-function, complex-derivative, locally-uniform-convergence, cycle-around-a-compact-set, rationals-are-countable, operations-on-countable-sets, hahn-banach-theorem, radius-of-convergence-of-complex-power-series, riemann-removable-singularity-theorem, complex-derivative-rules]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "6.2.2 Holomorphic calculus, 식 (6.2.8)–(6.2.10) (p.147), Theorem 6.9 (i)–(iv) (p.148, 증명 pp.148–150)"
    checked: original
    note: "(1)의 정의와 (2), (3)의 (ii), (4), (5)에 해당한다. 출처의 (ii)의 증명은 서로 안팎에 있는 두 고리와 분해 등식을 쓴다. 이 항목은 코시 공식으로 한 함수를 풀어 쓰고 적분의 순서를 바꾼다. (iii)과 (iv)의 증명의 뼈대는 출처와 같다."
  - ref: thill-normed-star-algebras
    loc: "(4.8) 유리함수의 스펙트럼 사상 정리 (pp.14–15)"
    checked: original
    note: "(4)의 유리함수의 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
바나흐 대수 $A$, 스펙트럼 $\operatorname{Sp}_A(a)$, 닫힌 부분대수는 [[banach-algebra|바나흐 대수]], 스펙트럼 반지름 $\operatorname{spr}(a)$는 [[spectral-radius-in-a-banach-algebra|바나흐 대수의 스펙트럼 반지름]]의 것이다. 닫힌 경로열의 유한 열 $\boldsymbol{\Gamma}$와 그 감는 수는 [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]], $A$의 값을 갖는 함수의 경로 적분은 [[integral-of-a-banach-valued-function|바나흐 공간값 함수의 적분]]의 것이다. 정칙함수는 [[complex-derivative|복소 미분]], 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 것이다.

열린집합 $U \subseteq \mathbb{C}$에서 정칙인 함수 $U \to \mathbb{C}$ 전체를 $\mathcal{O}(U)$로 쓴다. 점마다의 연산으로 $\mathbb{C}$-대수이다. $S \subseteq U$가 콤팩트일 때, 닫힌 경로열의 유한 열 $\boldsymbol{\Gamma}$가 **$U$ 안에서 $S$를 한 번 감는다**는 것은 $\boldsymbol{\Gamma}$의 상이 $U - S$의 부분집합이고, $S$의 모든 점에서 감는 수가 $1$이며 $\mathbb{C} - U$의 모든 점에서 감는 수가 $0$이라는 뜻으로 쓴다. 그런 $\boldsymbol{\Gamma}$는 [[cycle-around-a-compact-set|콤팩트 집합을 한 번 감는 닫힌 경로열]]의 (1)에 의해 늘 있다.

$A$는 바나흐 대수, $a \in A$, $U$는 $\operatorname{Sp}_A(a) \subseteq U$인 $\mathbb{C}$의 열린집합, $f \in \mathcal{O}(U)$라 하자.

**정의.** $\boldsymbol{\Gamma}$가 $U$ 안에서 $\operatorname{Sp}_A(a)$를 한 번 감을 때
$$
f(a) = \frac{1}{2\pi i} \int_{\boldsymbol{\Gamma}} f(\zeta)\,(\zeta 1 - a)^{-1}\, d\zeta
$$
로 정한다. 다음이 성립한다.

1. (잘 정의된다) $f(a)$는 $\boldsymbol{\Gamma}$를 어떻게 잡아도 같다. 또 $U'$도 $\operatorname{Sp}_A(a)$를 포함하는 열린집합이고 $f' \in \mathcal{O}(U')$이며, $\operatorname{Sp}_A(a) \subseteq V \subseteq U \cap U'$인 열린집합 $V$ 위에서 $f$와 $f'$의 값이 같으면 $f(a) = f'(a)$이다.
2. (대수 준동형)
   - (i) $f$를 $f(a)$로 보내는 함수 $\mathcal{O}(U) \to A$는 $\mathbb{C}$-대수 준동형이다.
   - (ii) $f$가 다항식 $p$의 다항함수이면 $f(a)$는 바나흐 대수의 (3)의 $p(a)$와 같다. $\mu \in \mathbb{C} - \operatorname{Sp}_A(a)$이고 $\mathbb{C} - \{\mu\}$에서 $f(z) = (\mu - z)^{-1}$이면 $f(a) = (\mu 1 - a)^{-1}$이다.
   - (iii) $b \in A$가 $a$와 교환하면 $b$는 $f(a)$와 교환한다.
   - (iv) $B$가 $A$의 닫힌 부분대수이고 $a \in B$, $\operatorname{Sp}_B(a) \subseteq U$이면 $f(a) \in B$이고, $B$에서 정한 $f(a)$와 같다.
3. (극한과 멱급수)
   - (i) $\mathcal{O}(U)$의 열 $(f_n)$이 $f$로 국소적으로 고르게 수렴하면 $f_n(a)$는 $f(a)$로 수렴한다.
   - (ii) $z_0 \in \mathbb{C}$, $R > \operatorname{spr}(a - z_0 1)$이고 $|z - z_0| < R$인 모든 $z$가 $U$에 들며 그런 $z$에서 $f(z) = \sum_{n=0}^{\infty} c_n(z - z_0)^n$이면 $f(a) = \sum_{n=0}^{\infty} c_n(a - z_0 1)^n$이다.
4. (**스펙트럼 사상 정리**, spectral mapping theorem) $\operatorname{Sp}_A(f(a)) = \{f(\lambda) : \lambda \in \operatorname{Sp}_A(a)\}$이다.
5. (합성) $V$가 $\operatorname{Sp}_A(f(a)) \subseteq V$인 열린집합이고 $h \in \mathcal{O}(V)$이면, $f^{-1}(V)$는 $\operatorname{Sp}_A(a)$를 포함하는 열린집합이고 그 위의 정칙함수 $h \circ f$에 대하여 $(h \circ f)(a) = h(f(a))$이다.
6. (다른 대수와 고유벡터)
   - (i) $\theta : A \to A'$이 바나흐 대수 사이의 연속인 $\mathbb{C}$-대수 준동형이면 $\theta(f(a)) = f(\theta(a))$이다.
   - (ii) $A = \mathscr{L}(X)$이고($X \ne \{0_X\}$는 $\mathbb{C}$ 위의 바나흐 공간) $x \in X$, $\lambda \in \mathbb{C}$, $x \ne 0_X$이고 $ax = \lambda x$이면 $f(a)x = f(\lambda)x$이다.
:::

:::english
Banach algebras $A$, spectra $\operatorname{Sp}_A(a)$, closed subalgebras and the spectral radius $\operatorname{spr}(a)$ are as in the preceding entries; finite sequences $\boldsymbol{\Gamma}$ of closed chains and their winding numbers are as in the entry on the homology form of Cauchy's theorem; path integrals of $A$-valued functions are as in the entry on integrals of Banach-valued functions. Write $\mathcal{O}(U)$ for the algebra of holomorphic functions on an open $U \subseteq \mathbb{C}$. For a compact $S \subseteq U$ we say that $\boldsymbol{\Gamma}$ winds once around $S$ in $U$ when its image lies in $U - S$, its winding number is $1$ at every point of $S$ and $0$ at every point of $\mathbb{C} - U$. Such a $\boldsymbol{\Gamma}$ always exists by (1) of the entry on cycles around compact sets.

Let $a \in A$, let $U$ be open with $\operatorname{Sp}_A(a) \subseteq U$, and let $f \in \mathcal{O}(U)$.

**Definition.** $f(a) = \frac{1}{2\pi i} \int_{\boldsymbol{\Gamma}} f(\zeta)(\zeta 1 - a)^{-1}\,d\zeta$, where $\boldsymbol{\Gamma}$ winds once around $\operatorname{Sp}_A(a)$ in $U$.

1. (Well defined) $f(a)$ does not depend on $\boldsymbol{\Gamma}$. If $f' \in \mathcal{O}(U')$ with $\operatorname{Sp}_A(a) \subseteq U'$ and $f = f'$ on an open set $V$ with $\operatorname{Sp}_A(a) \subseteq V \subseteq U \cap U'$, then $f(a) = f'(a)$.
2. (Algebra homomorphism) (i) The map $f \to f(a)$ from $\mathcal{O}(U)$ to $A$ is a homomorphism of $\mathbb{C}$-algebras. (ii) For the polynomial function of $p$ it gives $p(a)$, and for $f(z) = (\mu - z)^{-1}$ on $\mathbb{C} - \{\mu\}$ with $\mu \notin \operatorname{Sp}_A(a)$ it gives $(\mu 1 - a)^{-1}$. (iii) If $b$ commutes with $a$, it commutes with $f(a)$. (iv) If $a$ lies in a closed subalgebra $B$ and $\operatorname{Sp}_B(a) \subseteq U$, then $f(a) \in B$ and it equals the value computed in $B$.
3. (Limits and power series) (i) If $f_n \to f$ locally uniformly in $\mathcal{O}(U)$, then $f_n(a) \to f(a)$. (ii) If $R > \operatorname{spr}(a - z_0 1)$, the disc $|z - z_0| < R$ lies in $U$ and $f(z) = \sum_{n=0}^{\infty} c_n(z - z_0)^n$ whenever $|z - z_0| < R$, then $f(a) = \sum_{n=0}^{\infty} c_n(a - z_0 1)^n$.
4. (Spectral mapping theorem) $\operatorname{Sp}_A(f(a)) = \{f(\lambda) : \lambda \in \operatorname{Sp}_A(a)\}$.
5. (Composition) If $V$ is open, $\operatorname{Sp}_A(f(a)) \subseteq V$ and $h \in \mathcal{O}(V)$, then $f^{-1}(V)$ is an open set containing $\operatorname{Sp}_A(a)$, and $(h \circ f)(a) = h(f(a))$ for the holomorphic function $h \circ f$ on it.
6. (Other algebras and eigenvectors) (i) $\theta(f(a)) = f(\theta(a))$ for a continuous algebra homomorphism $\theta : A \to A'$ of Banach algebras. (ii) If $A = \mathscr{L}(X)$ for a complex Banach space $X \ne \{0_X\}$ and $ax = \lambda x$ with $x \ne 0_X$, then $f(a)x = f(\lambda)x$.
:::

## 직관

다항식에는 $a$를 바로 대입할 수 있습니다. 멱급수에도 수렴하는 한 대입할 수 있습니다. 그런데 $\sqrt{z}$나 $\operatorname{Log} z$처럼 스펙트럼 전체를 덮는 수렴 원판이 없는 함수, 또는 스펙트럼의 두 조각에서 서로 다른 값을 갖는 함수에는 이 방법이 통하지 않습니다.

코시 적분 공식은 함수의 값을 $1/(\zeta - z)$라는 간단한 함수들의 평균으로 씁니다. $z$ 자리에 $a$를 넣으면 $(\zeta 1 - a)^{-1}$이 되고, 이것은 $\zeta$가 스펙트럼 밖에 있으면 뜻이 있습니다. 그래서 스펙트럼을 둘러싸는 길을 따라 평균을 내면 $f(a)$를 얻습니다.

정의에서 정말로 필요한 것은 스펙트럼 가까이에서의 $f$의 값뿐입니다. (1)의 둘째 문장이 그것입니다. 스펙트럼 위에서의 값만으로는 모자랍니다. $a$가 거듭제곱해서 $0$이 되는 원소이면 스펙트럼은 $\{0\}$이지만, $f(a)$에는 $0$에서의 $f$의 도함수들도 들어갑니다.

## 증명

:::idea
(1)은 유계 범함수를 적용하여 스칼라값 함수의 코시 정리로 바꾼다. (2)의 곱은 $f$를 코시 공식으로 풀어 쓰고 두 적분의 순서를 바꾼다. 안쪽 적분을 계산할 때 $(\zeta - z)k(z)$에 $a$를 대입하면 $(\zeta 1 - a)k(a)$라는 간단한 경우만 쓴다. (5)도 같은 방법이다.
:::

:::hint
한–바나흐 정리를 쓸 공간을 가분으로 만들려면, $a$와 실수부와 허수부가 유리수인 점 $\zeta$에서의 역이 생성하는 닫힌 부분대수를 보라.
:::

:::hint
$(\zeta - \mu)(\zeta 1 - a)^{-1} = 1 + (a - \mu 1)(\zeta 1 - a)^{-1}$이다.
:::

:::hint
곱에서는 두 개의 열을 쓴다. 안쪽의 $\boldsymbol{\Delta}$는 바깥쪽의 $\boldsymbol{\Gamma}$가 감는 수 $1$로 감는 점들의 열린집합 안에서 잡으라.
:::

:::proof
$K = \operatorname{Sp}_A(a)$, $R(\zeta) = (\zeta 1 - a)^{-1}$($\zeta \in \mathbb{C} - K$)로 쓴다. 바나흐 대수의 (2)의 (iii)에 의해 $R$는 연속이고, $K \ne \emptyset$은 콤팩트이다.

**(1).** $\boldsymbol{\Gamma}$와 $\boldsymbol{\Gamma}'$이 모두 $U$ 안에서 $K$를 한 번 감는다고 하자. 실수부와 허수부가 유리수인 복소수 가운데 $K$에 들지 않는 것 전체는 번호로 늘어놓을 수 있다([[rationals-are-countable|유리수의 가산성]]과 [[operations-on-countable-sets|가산집합의 연산]]). $a$와 그런 점 $\zeta$에서의 $R(\zeta)$ 전체가 생성하는 닫힌 부분대수를 $B$라 하면, 바나흐 대수의 (6)의 (iii)에 의해 $B$는 가분이다. $\mathbb{C} - K$는 열린집합이므로 그 점은 모두 그런 점들의 극한이고, $R$가 연속이며 $B$가 닫혀 있으므로 모든 $\zeta \in \mathbb{C} - K$에서 $R(\zeta) \in B$이다. 따라서
$$
\begin{aligned}
d &= \int_{\boldsymbol{\Gamma}} f(\zeta)R(\zeta)\,d\zeta \\
&\quad - \int_{\boldsymbol{\Gamma}'} f(\zeta)R(\zeta)\,d\zeta
\end{aligned}
$$
도 $B$의 원소이다.

$\varphi$가 $B$ 위의 유계 범함수라 하고 $g(\zeta) = \varphi(R(\zeta))$로 두자. 분해 등식에 의해 $\zeta \ne \zeta_0$이면
$$
\frac{g(\zeta) - g(\zeta_0)}{\zeta - \zeta_0} = -\varphi\bigl(R(\zeta)R(\zeta_0)\bigr)
$$
이고 $\zeta$가 $\zeta_0$으로 갈 때 $-\varphi(R(\zeta_0)^2)$으로 수렴한다. 그러므로 $fg$는 열린집합 $U - K$에서 정칙이다. 두 열의 상은 $U - K$의 부분집합이고, $U - K$에 들지 않는 점은 $K$의 점이거나 $\mathbb{C} - U$의 점이어서 두 열의 감는 수가 거기서 같다. 감는 수로 쓴 코시 정리의 (5)에 의해 $\varphi(d) = \int_{\boldsymbol{\Gamma}} fg - \int_{\boldsymbol{\Gamma}'} fg = 0$이다. $\varphi$는 아무 범함수이므로 [[hahn-banach-theorem|한–바나흐 정리]]의 (3)의 (iii)에 의해 $d = 0$이다.

둘째 문장을 보인다. $V$ 안에서 $K$를 한 번 감는 $\boldsymbol{\Lambda}$를 잡는다. $V$ 밖에서 감는 수가 $0$이므로 $\boldsymbol{\Lambda}$는 $U$ 안에서도, $U'$ 안에서도 $K$를 한 번 감는다. $\boldsymbol{\Lambda}$의 상에서 $f$와 $f'$의 값이 같으므로 앞 문장에 의해 $f(a) = f'(a)$이다.

**계산에 쓸 등식.** $k \in \mathcal{O}(U)$, $\mu \in \mathbb{C}$이고 $q(z) = (z - \mu)k(z)$라 하면
$$
q(a) = (a - \mu 1)\,k(a)
$$
이다. $(\zeta - \mu)R(\zeta) = 1 + (a - \mu 1)R(\zeta)$이고, 콤팩트 집합을 한 번 감는 닫힌 경로열의 (3)에 의해 $\int_{\boldsymbol{\Gamma}} k(\zeta)1\,d\zeta = 0$이며, $a - \mu 1$을 곱하는 것은 적분과 순서를 바꿀 수 있기 때문이다. 이것을 (가)라 하자.

또 $f = 1$이면 $f(a) = 1$이다. (1)에 의해 $U = \mathbb{C}$로 보고 $r > \lVert a \rVert_A$인 원 경로 $\gamma_{0,r}$을 쓰면 된다. 노이만 급수 $R(\zeta) = \sum_{n=0}^{\infty} \zeta^{-n-1}a^n$이 $|\zeta| = r$에서 고르게 수렴하므로 항마다 적분할 수 있고, $\int_{\gamma_{0,r}} \zeta^{-n-1}d\zeta$는 $n = 0$에서 $2\pi i$, $n \ge 1$에서 $0$이다. 이것을 (나)라 하자.

**(2).** $f(a)$가 $f$에 대하여 선형이라는 것은 적분의 선형성이다. 다항함수에서는 (가)를 $\mu = 0$으로 쓰면 $z^{n+1}$에 대입한 값이 $a$와 $z^n$에 대입한 값의 곱이므로, (나)에서 시작하는 귀납법과 선형성에서 (ii)의 앞부분이 나온다. $\mu \notin K$이면 $U = \mathbb{C} - \{\mu\}$에서 $k(z) = (\mu - z)^{-1}$에 (가)와 (나)를 써서 $(\mu 1 - a)k(a) = 1$을 얻는다. $\mu 1 - a$는 가역원이므로 (ii)의 뒷부분이 나온다.

곱을 본다. $f, g \in \mathcal{O}(U)$라 하자. $U$ 안에서 $K$를 한 번 감는 $\boldsymbol{\Gamma}$를 잡고, 그 상에 들지 않고 감는 수가 $1$인 점 전체의 집합을 $D$라 하자. 콤팩트 집합을 한 번 감는 닫힌 경로열의 (2)에 의해 $D$는 열린집합이고 $K \subseteq D \subseteq U$이다. $D$ 안에서 $K$를 한 번 감는 $\boldsymbol{\Delta}$를 잡는다. $\boldsymbol{\Delta}$는 $U$ 안에서도 $K$를 한 번 감는다. $w$가 $\boldsymbol{\Delta}$의 상의 점이면 $w \in D$이므로 같은 항목의 (3)에 의해 $f(w) = \frac{1}{2\pi i}\int_{\boldsymbol{\Gamma}} \frac{f(\zeta)}{\zeta - w}d\zeta$이다. 그러므로
$$
\begin{aligned}
&(2\pi i)^2 (fg)(a) \\
&\ = \int_{\boldsymbol{\Delta}} \Bigl(\int_{\boldsymbol{\Gamma}} \frac{f(\zeta)}{\zeta - w}\,d\zeta\Bigr) g(w)R(w)\,dw \\
&\ = \int_{\boldsymbol{\Gamma}} f(\zeta) \Bigl(\int_{\boldsymbol{\Delta}} \frac{g(w)R(w)}{\zeta - w}\,dw\Bigr)d\zeta
\end{aligned}
$$
이다. 두 상은 서로 만나지 않아 피적분함수가 두 변수에 대하여 연속이므로 바나흐 공간값 함수의 적분의 (5)로 순서를 바꾸었다. $\zeta$가 $\boldsymbol{\Gamma}$의 상의 점이면 $\zeta \notin D$이므로 $k_\zeta(z) = g(z)/(\zeta - z)$는 $D$에서 정칙이고, 안쪽의 적분은 $2\pi i\,k_\zeta(a)$이다. $(\zeta - z)k_\zeta(z) = g(z)$이므로 (가)에 의해 $(\zeta 1 - a)k_\zeta(a) = g(a)$, 곧 $k_\zeta(a) = R(\zeta)g(a)$이다. 따라서
$$
\begin{aligned}
(fg)(a) &= \frac{1}{2\pi i}\int_{\boldsymbol{\Gamma}} f(\zeta)R(\zeta)g(a)\,d\zeta \\
&= f(a)g(a)
\end{aligned}
$$
이다. (나)와 함께 (i)이 증명되었다.

(iii) $b$가 $a$와 교환하면 $bR(\zeta) = R(\zeta)b$이다. $c$를 $bc - cb$로 보내는 것은 $A$ 위의 유계 작용소이므로 적분 안으로 넣으면 $bf(a) - f(a)b = 0$이다. (iv) 바나흐 대수의 (5)의 (ii)에 의해 $K \subseteq \operatorname{Sp}_B(a)$이다. $U$ 안에서 $\operatorname{Sp}_B(a)$를 한 번 감는 $\boldsymbol{\Gamma}$는 $K$도 한 번 감고, 그 상에서 $R(\zeta)$는 $B$의 원소이며 $B$에서 구한 역과 같다. $B$가 닫혀 있으므로 적분의 값도 $B$의 원소이다.

**(3).** (i) $\boldsymbol{\Gamma}$의 상은 $U$의 콤팩트 부분집합이므로 국소적으로 고른 수렴의 (2)에 의해 $(f_n)$은 그 위에서 $f$로 고르게 수렴한다. $\lVert R(\zeta) \rVert_A$는 그 위에서 유계이므로 바나흐 공간값 함수의 적분의 (4)의 (ii)에 의해 $f_n(a)$는 $f(a)$로 수렴한다. (ii) $\operatorname{Sp}_A(a - z_0 1)$은 $K$의 점에서 $z_0$을 뺀 것 전체이므로 $K \subseteq B(z_0, R)$이다. (1)에 의해 $U = B(z_0, R)$로 보아도 된다. $0 < r < R$이면 [[radius-of-convergence-of-complex-power-series|복소 멱급수의 수렴 반지름]]의 (5)의 (i)에 의해 $|c_n|r^n$의 급수가 수렴하므로 부분합의 다항함수는 $|z - z_0| \le r$에서 $f$로 고르게 수렴한다. $U$의 콤팩트 부분집합은 그런 원판에 포함되므로 국소적으로 고른 수렴의 (2)에 의해 수렴은 $U$에서 국소적으로 고르다. 이제 (i)과 (2)의 (ii)를 쓴다.

**(4).** $\lambda \in K$라 하자. [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)에 의해 $f(z) - f(\lambda) = (z - \lambda)k(z)$인 $k \in \mathcal{O}(U)$가 있다. (가)에 의해 $f(a) - f(\lambda)1 = (a - \lambda 1)k(a)$이고 두 인수는 교환한다. 왼쪽이 가역원이면 바나흐 대수의 (2)의 (iv)에 의해 $a - \lambda 1$이 가역원이 되어 모순이다. 따라서 $f(\lambda) \in \operatorname{Sp}_A(f(a))$이다. 거꾸로 $\mu$가 $K$에서의 $f$의 값이 아니라고 하자. $V = \{z \in U : f(z) \ne \mu\}$는 $K$를 포함하는 열린집합이고 $k = 1/(f - \mu) \in \mathcal{O}(V)$이다([[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)). (1)과 (2)에 의해 $k(a)$는 $f(a) - \mu 1$의 역이다.

**(5).** (4)에 의해 $K \subseteq f^{-1}(V)$이고, $f$가 연속이므로 $f^{-1}(V)$는 열린집합이다. $V$ 안에서 $\operatorname{Sp}_A(f(a))$를 한 번 감는 $\boldsymbol{\Delta}$를 잡고, 그 상에 들지 않고 감는 수가 $1$인 점 전체를 $D$라 하자. $f^{-1}(D)$는 $K$를 포함하는 열린집합이다. 그 안에서 $K$를 한 번 감는 $\boldsymbol{\Gamma}$를 잡는다. $\zeta$가 $\boldsymbol{\Gamma}$의 상의 점이면 $f(\zeta) \in D$이므로 $h(f(\zeta)) = \frac{1}{2\pi i}\int_{\boldsymbol{\Delta}} \frac{h(w)}{w - f(\zeta)}dw$이다. 순서를 바꾸면
$$
\begin{aligned}
&(2\pi i)^2 (h \circ f)(a) \\
&\quad = \int_{\boldsymbol{\Delta}} h(w) \Bigl(\int_{\boldsymbol{\Gamma}} \frac{R(\zeta)}{w - f(\zeta)}\,d\zeta\Bigr)dw
\end{aligned}
$$
이다. $w$가 $\boldsymbol{\Delta}$의 상의 점이면 $w \notin D$이므로 $1/(w - f)$는 $f^{-1}(D)$에서 정칙이고, (2)의 (i)에 의해 안쪽의 적분은 $2\pi i\,(w1 - f(a))^{-1}$이다. 따라서 오른쪽은 $(2\pi i)^2h(f(a))$이다.

**(6).** (i) 바나흐 대수의 (5)의 (i)에 의해 $\operatorname{Sp}_{A'}(\theta(a)) \subseteq K$이므로 $U$ 안에서 $K$를 한 번 감는 $\boldsymbol{\Gamma}$는 $\operatorname{Sp}_{A'}(\theta(a))$도 한 번 감는다. $\theta(R(\zeta)) = (\zeta 1 - \theta(a))^{-1}$이고 $\theta$는 유계 작용소이므로 적분 안으로 넣는다. (ii) $\lambda \in K$이고 $\boldsymbol{\Gamma}$의 상의 점 $\zeta$에서 $(\zeta 1 - a)x = (\zeta - \lambda)x$이므로 $R(\zeta)x = (\zeta - \lambda)^{-1}x$이다. 작용소를 $x$에서의 값으로 보내는 것은 유계 작용소 $\mathscr{L}(X) \to X$이므로 $f(a)x = \frac{1}{2\pi i}\int_{\boldsymbol{\Gamma}} \frac{f(\zeta)}{\zeta - \lambda}x\,d\zeta$이고, 이것은 콤팩트 집합을 한 번 감는 닫힌 경로열의 (3)에 의해 $f(\lambda)x$이다.
:::

## 예시와 반례

:::example[제곱하면 영이 되는 원소에 대입하기]
$a^2 = 0$이고 $a \ne 0$이면 $\operatorname{Sp}_A(a) = \{0\}$이고 $(\zeta 1 - a)^{-1} = \zeta^{-1}1 + \zeta^{-2}a$입니다. $f$가 $0$의 근방에서 정칙이면 작은 원을 따라 적분하여 $f(a) = f(0)1 + f'(0)a$를 얻습니다. $f = 0$과 $f(z) = z$는 스펙트럼 위에서 값이 같지만 $f(a)$는 $0$과 $a$로 다릅니다.
:::

:::example[음의 실수와 영을 피하는 스펙트럼과 제곱근]
$\operatorname{Sp}_A(a)$가 $\mathbb{C} - \{t \in \mathbb{R} : t \le 0\}$에 포함된다고 합시다. 그 위의 정칙함수 $f(z) = \exp(\frac{1}{2}\operatorname{Log} z)$는 $f(z)^2 = z$를 만족하므로 $f(a)^2 = a$입니다. (4)에 의해 $f(a)$의 스펙트럼은 실수부가 양수인 점으로 되어 있습니다. $a$가 대각성분이 $1$, $4$인 대각행렬이면 $f(a)$의 대각성분은 $1$, $2$입니다.
:::

:::counterexample[스펙트럼의 한 점을 감지 않는 길]
$a$가 대각성분이 $0$, $3$인 대각행렬이고 $f = 1$이라 합시다. $\gamma_{0,1}$을 따라 적분하면 $\frac{1}{2\pi i}\int_{\gamma_{0,1}} (\zeta 1 - a)^{-1}d\zeta$는 대각성분이 $1$, $0$인 대각행렬이고 $1$이 아닙니다. 감는 수가 $3$에서 $0$이기 때문입니다.
:::

:::counterexample[제곱근이 없는 가역원]
원 위의 연속함수의 대수 $C(\mathbb{T}, \mathbb{C})$에서 $a(z) = z$라 합시다. $a$는 가역원이고 스펙트럼은 $\mathbb{T}$입니다. $b^2 = a$인 $b$가 있다면 원을 한 바퀴 돌 때 $b$의 감는 수의 두 배가 $1$이어야 하므로 모순입니다. $\mathbb{T}$를 포함하는 열린집합에서 $f(z)^2 = z$인 정칙함수 $f$가 없다는 것도 (2)에서 나옵니다.
:::

## 확인 질문

:::check[$f$가 $U$에서 정칙이고 $\operatorname{Sp}_A(a)$의 모든 점에서 $0$이 아니면 $f(a)$는 가역원인가?]
그렇습니다. (4)에 의해 $0 \notin \operatorname{Sp}_A(f(a))$입니다. 역은 $\{z \in U : f(z) \ne 0\}$ 위의 함수 $1/f$에 $a$를 대입한 것입니다.
:::

:::check[$\exp(a)$를 급수로 정한 것과 이 항목의 방법으로 정한 것은 같은가?]
같습니다. $U = \mathbb{C}$이고 모든 $R$에서 급수가 수렴하므로 (3)의 (ii)를 $z_0 = 0$으로 쓰면 됩니다.
:::
