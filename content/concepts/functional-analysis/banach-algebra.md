---
title: 바나흐 대수
title_en: Banach Algebras
aliases: [바나흐 대수, 바나흐 대수의 스펙트럼, 닫힌 부분대수, 생성하는 닫힌 부분대수, Banach algebra, spectrum in a Banach algebra, closed subalgebra]
kind: definition
field: functional-analysis
msc: ["46H05", "47A10"]
level: grad
summary: 곱의 노름이 노름의 곱 이하인 복소 바나흐 공간이면서 대수인 것을 바나흐 대수라 하고, 원소의 스펙트럼을 정의한다. 왼쪽 곱하기로 작용소의 대수에 넣어 노이만 급수와 스펙트럼의 콤팩트성을 옮겨 오고, 다항식의 스펙트럼, 닫힌 부분대수에서 스펙트럼이 달라지는 방식, 원소들이 생성하는 닫힌 부분대수, 아이디얼의 폐포를 증명한다.
requires: [normed-space, banach-space, tensor-algebra, center-and-opposite-ring, field, minimal-polynomial-in-a-finite-dimensional-algebra, space-of-bounded-operators, bounded-linear-operator, spectrum-of-an-operator, space-of-bounded-functions-is-banach, separable-normed-space, absolutely-convergent-series-in-a-normed-space, invertible-operators-and-neumann-series, compact-subsets-of-complex-plane, spectrum-is-nonempty, algebraically-closed-field, splitting-field, continuity-of-complex-operations, matrices-and-linear-maps-over-a-field, norms-on-finite-dimensional-spaces, completeness-of-lp-spaces, lp-space-on-a-set, finitely-supported-and-null-functions, extension-from-a-dense-subspace, absolutely-summable-scalar-function, pairing-of-natural-numbers, recursion-theorem]
sources:
  - ref: arcozzi-functional-analysis
    loc: "6.1.1 Definition and basic properties, 식 (6.1.1)과 그 뒤의 정의 (p.135), 보기 (1)–(7) (p.136), Theorem 6.1 (p.136, 증명 p.137); 6.1.2절의 Theorem 6.2 (p.137), 식 (6.1.3), (6.1.4)와 Theorem 6.3 (p.138); 6.2.2절의 Lemma 6.2 (p.147, 증명 p.148); 6.4절의 Lemma 6.5, Corollary 6.3 (p.154)"
    checked: original
    note: "출처의 대수에는 단위원이 없을 수 있고, 있으면 노름이 1 이라고 정한다. 이 항목은 단위원을 대수의 정의에 넣었다. 보기 (1), (3), (4), (5)는 (4)의 네 예와 같은 대상이거나(𝓛(X), ℓ¹(ℤ), 행렬) 그것을 포함하는 더 넓은 경우이다(콤팩트 공간 위의 연속함수). Theorem 6.1 의 (2)는 (2)의 (iv), Lemma 6.2 는 (2)의 (vi), Lemma 6.5 와 Corollary 6.3 은 (7)에 해당한다. 출처는 노이만 급수와 분해 등식을 대수에서 바로 증명하고, 이 항목은 왼쪽 곱하기로 작용소의 정리에서 옮긴다."
  - ref: thill-normed-star-algebras
    loc: "(3.5) (p.11), (4.3) (p.13), (4.5) (p.13), (4.8) 유리함수의 스펙트럼 사상 정리 (pp.14–15), (4.10) (pp.15–16), (4.11) (p.16), (5.5) (p.18), (10.1) (p.32), (10.2), (10.3) (p.33), (14.6) (p.44)"
    checked: original
    note: "(2)의 (iii), (iv), (vii)과 (3), (5)의 (ii)에 해당한다. (3.5)는 군 위의 ℓ¹ 이고 군이 ℤ 일 때가 (4)의 (iv)이다. (10.1)–(10.3)은 닫힌 부분대수에서 스펙트럼의 경계와 실수 스펙트럼이 어떻게 되는지를 다루어 (5)의 (iii), (iv)와 겹치고, (14.6)의 (iii)은 (7)과 겹친다. (4.8)은 스펙트럼에 극이 없는 유리함수까지 다루고, 증명은 이 항목의 (3)과 같이 일차식의 곱으로 나눈다. 출처의 대수에는 단위원이 없을 수 있어 (4.10)과 (4.11)은 0 을 뺀 집합의 식으로 적혀 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
노름공간과 급수는 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]]의 것이고 이 항목의 스칼라는 모두 복소수이다. 체 $\mathbb{C}$ 위의 대수, 곧 $\mathbb{C}$-대수와 $\mathbb{C}$-대수 준동형은 [[tensor-algebra|텐서 대수]]에서 정한 것이고, 한쪽 아이디얼, 부분대수, $S$와 교환하는 원소 전체의 집합 $C_A(S)$는 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. 대수의 단위원을 $1$로 쓰고, 스칼라 $\lambda$의 배 $\lambda 1$을 그대로 적는다. 가역원과 역 $a^{-1}$은 [[field|가역원과 체]]의 것이다. 왼쪽 곱하기 $L_a$와 다항식에 원소를 대입한 값 $p(a)$는 [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 것이다. 작용소의 공간 $\mathscr{L}(X)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 작용소 노름은 [[bounded-linear-operator|유계 작용소와 작용소 노름]], 작용소의 스펙트럼 $\operatorname{Sp}(T)$는 [[spectrum-of-an-operator|작용소의 스펙트럼]]의 것이다.

**바나흐 대수.** $\mathbb{C}$-대수 $A$와 벡터공간 $A$ 위의 노름 $\lVert \cdot \rVert_A$가 다음을 만족할 때 $A$를 **바나흐 대수**(Banach algebra)라 한다.

- (i) 이 노름으로 $A$는 바나흐 공간이다.
- (ii) 모든 $a, b \in A$에서 $\lVert ab \rVert_A \le \lVert a \rVert_A \lVert b \rVert_A$이다.
- (iii) $\lVert 1 \rVert_A = 1$이다.

(iii)에 의해 $1 \ne 0$이므로 $A \ne \{0\}$이다. 곱이 교환법칙을 만족하면 **가환 바나흐 대수**라 한다. $A$의 부분대수는 늘 $1$을 원소로 갖는다. $A$의 닫힌집합인 부분대수를 **닫힌 부분대수**라 한다.

**스펙트럼.** $a \in A$에 대하여
$$
\begin{aligned}
&\operatorname{Sp}_A(a) \\
&\quad = \{\lambda \in \mathbb{C} : \\
&\qquad \lambda 1 - a \text{는 } A \text{의 가역원이 아니다}\}
\end{aligned}
$$
를 $A$에서 $a$의 **스펙트럼**(spectrum)이라 한다.

아래에서 $A$는 바나흐 대수이고 $a, b \in A$이다. 다음이 성립한다.

1. (왼쪽 곱하기)
   - (i) $L_a \in \mathscr{L}(A)$이고 $\lVert L_a \rVert_{\mathrm{op}} = \lVert a \rVert_A$이다. $a$를 $L_a$로 보내는 함수 $L : A \to \mathscr{L}(A)$는 단사인 $\mathbb{C}$-대수 준동형이고 거리를 보존한다.
   - (ii) $a$가 가역원인 것은 정확히 작용소 $L_a$가 가역일 때이고, 이때 $(L_a)^{-1} = L_{a^{-1}}$이다. 따라서 $\operatorname{Sp}_A(a) = \operatorname{Sp}(L_a)$이다.
2. (작용소에서 옮겨 오는 사실)
   - (i) $(a_n)$이 $a$로, $(b_n)$이 $b$로 수렴하면 $(a_n b_n)$은 $ab$로 수렴한다. $0$ 이상인 모든 정수 $n$에서 $\lVert a^n \rVert_A \le \lVert a \rVert_A^n$이다.
   - (ii) (노이만 급수) 실수 $\lVert a^n \rVert_A$($n \ge 0$)의 급수가 수렴하면 $1 - a$는 가역원이고 역은 $\sum_{n=0}^{\infty} a^n$이다. $\lVert a \rVert_A < 1$이면 이 가정이 성립한다. $|\lambda| > \lVert a \rVert_A$이면 $\lambda 1 - a$는 가역원이고 $\lVert (\lambda 1 - a)^{-1} \rVert_A \le (|\lambda| - \lVert a \rVert_A)^{-1}$이다.
   - (iii) 가역원 전체의 집합은 $A$의 열린집합이고, 그 위에서 $a$를 $a^{-1}$로 보내는 사상은 연속이다.
   - (iv) $ab = ba$이고 $ab$가 가역원이면 $a$와 $b$는 둘 다 가역원이다.
   - (v) $\operatorname{Sp}_A(a)$는 $\mathbb{C}$의 콤팩트 부분집합이고 그 원소 $\lambda$는 $|\lambda| \le \lVert a \rVert_A$를 만족한다.
   - (vi) (분해 등식) $\lambda, \mu \in \mathbb{C} - \operatorname{Sp}_A(a)$이면
     $$
     \begin{aligned}
     &(\lambda 1 - a)^{-1} - (\mu 1 - a)^{-1} \\
     &\quad = (\mu - \lambda)\,(\lambda 1 - a)^{-1} \\
     &\qquad \times (\mu 1 - a)^{-1}
     \end{aligned}
     $$
     이고 두 역은 서로 교환한다.
   - (vii) $\operatorname{Sp}_A(ab) \cup \{0\} = \operatorname{Sp}_A(ba) \cup \{0\}$이다.
3. (다항식) $p \in \mathbb{C}[X]$의 차수가 $1$ 이상이면
   $$
   \begin{aligned}
   &\operatorname{Sp}_A(p(a)) \\
   &\quad = \{p(\lambda) : \lambda \in \operatorname{Sp}_A(a)\}
   \end{aligned}
   $$
   이다.
4. (예)
   - (i) $X \ne \{0_X\}$가 $\mathbb{C}$ 위의 바나흐 공간이면 $\mathscr{L}(X)$는 합성을 곱, $i_X$를 단위원으로 하고 작용소 노름을 노름으로 하는 바나흐 대수이다. 가역원은 정확히 가역인 작용소이고 $\operatorname{Sp}_{\mathscr{L}(X)}(T) = \operatorname{Sp}(T)$이다.
   - (ii) $K$가 공집합이 아닌 콤팩트 공간이면 연속함수의 공간 $C(K, \mathbb{C})$([[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 (4))는 점마다의 곱과 고른 노름으로 가환 바나흐 대수이다. $f$가 가역원인 것은 정확히 $f$가 $0$을 값으로 갖지 않을 때이고, $f$의 스펙트럼은 상 $f(K)$이다.
   - (iii) $n$이 자연수이면 $M_{n \times n}(\mathbb{C})$는 표준내적의 노름을 준 $\mathbb{C}^n$에서의 $\lVert T_Q \rVert_{\mathrm{op}}$를 행렬 $Q$의 노름으로 하여 바나흐 대수이고, $Q$의 스펙트럼은 $Q$의 고윳값 전체의 집합이다.
   - (iv) $a, b \in \ell^1(\mathbb{Z})$(스칼라는 복소수)와 정수 $n$에 대하여
     $$
     \begin{aligned}
     &(a \ast b)(n) \\
     &\quad = \sum_{k \in \mathbb{Z}} a(k)\, b(n - k)
     \end{aligned}
     $$
     로 정하면 오른쪽은 절대합가능한 함수의 합이고, $\ell^1(\mathbb{Z})$는 이 곱과 노름 $\lVert \cdot \rVert_{\ell^1}$로 가환 바나흐 대수이다. 단위원은 $e_0$이고 모든 정수 $k$, $l$에서 $e_k \ast e_l = e_{k+l}$이다. 이 곱을 **합성곱**(convolution)이라 한다.
5. (준동형과 닫힌 부분대수)
   - (i) $A'$도 바나흐 대수이고 $\theta : A \to A'$이 $\mathbb{C}$-대수 준동형이면 $\operatorname{Sp}_{A'}(\theta(a)) \subseteq \operatorname{Sp}_A(a)$이다.
   - (ii) $B$가 $A$의 닫힌 부분대수이면 $B$는 $A$의 노름으로 바나흐 대수이고, $b \in B$이면 $\operatorname{Sp}_A(b) \subseteq \operatorname{Sp}_B(b)$이다.
   - (iii) (ii)에서 $\lambda \in \operatorname{Sp}_B(b)$가 $\mathbb{C} - \operatorname{Sp}_B(b)$의 폐포에 들면 $\lambda \in \operatorname{Sp}_A(b)$이다.
   - (iv) (ii)에서 $\operatorname{Sp}_A(b)$의 원소가 모두 실수이면 $\operatorname{Sp}_B(b) = \operatorname{Sp}_A(b)$이다.
6. (생성하는 닫힌 부분대수) $S \subseteq A$라 하자.
   - (i) $S$의 원소의 유한한 열의 곱(길이 $0$인 열의 곱은 $1$이다) 전체가 생성하는 부분공간의 폐포는 $A$의 닫힌 부분대수이고, $S$를 포함하는 모든 닫힌 부분대수에 포함된다. 이것을 $S$가 **생성하는 닫힌 부분대수**라 하고 $\operatorname{alg}(S)$로 쓴다.
   - (ii) $b$가 $S$의 모든 원소와 교환하면 $b$는 $\operatorname{alg}(S)$의 모든 원소와 교환한다. $S$의 원소가 서로 교환하면 $\operatorname{alg}(S)$는 가환이다.
   - (iii) $(s_n)$이 $A$의 수열이고 $S = \{s_n : n \in \mathbb{N}\}$이면 $\operatorname{alg}(S)$는 [[separable-normed-space|가분]]이다.
7. (아이디얼) $I$가 $A$의 왼쪽 아이디얼이거나 오른쪽 아이디얼이고 $I \ne A$라 하자. 모든 $x \in I$에서 $\lVert 1 - x \rVert_A \ge 1$이다. $I$의 폐포 $\overline{I}$는 같은 쪽의 아이디얼이고 $\overline{I} \ne A$이다.
:::

:::english
Normed spaces, series and Banach spaces are as in the corresponding entries, and all scalars in this entry are complex. Algebras over $\mathbb{C}$ and their homomorphisms are as in the entry on tensor algebras; one-sided ideals, subalgebras and the set $C_A(S)$ of elements commuting with $S$ are as in the entry on centres and opposite rings. The unit is written $1$. Left multiplication $L_a$ and the value $p(a)$ of a polynomial at an element are as in the entry on elements of a finite-dimensional algebra. The spaces $\mathscr{L}(X)$, the operator norm and the spectrum $\operatorname{Sp}(T)$ of an operator are as in their entries.

**Banach algebra.** A $\mathbb{C}$-algebra $A$ with a norm $\lVert \cdot \rVert_A$ is a Banach algebra when (i) $A$ is a Banach space for this norm, (ii) $\lVert ab \rVert_A \le \lVert a \rVert_A \lVert b \rVert_A$ for all $a, b \in A$, and (iii) $\lVert 1 \rVert_A = 1$. Hence $A \ne \{0\}$. It is commutative when its product is. Subalgebras always contain $1$; a subalgebra that is a closed set is a closed subalgebra.

**Spectrum.** For $a \in A$, $\operatorname{Sp}_A(a)$ is the set of $\lambda \in \mathbb{C}$ for which $\lambda 1 - a$ is not invertible in $A$.

Let $A$ be a Banach algebra and $a, b \in A$.

1. (Left multiplication) (i) $L_a \in \mathscr{L}(A)$ and $\lVert L_a \rVert_{\mathrm{op}} = \lVert a \rVert_A$; the map $a \to L_a$ is an injective algebra homomorphism $A \to \mathscr{L}(A)$ that preserves distances. (ii) $a$ is invertible exactly when the operator $L_a$ is, and then $(L_a)^{-1} = L_{a^{-1}}$. Hence $\operatorname{Sp}_A(a) = \operatorname{Sp}(L_a)$.
2. (Facts carried over from operators) (i) If $a_n \to a$ and $b_n \to b$ then $a_n b_n \to ab$; and $\lVert a^n \rVert_A \le \lVert a \rVert_A^n$ for $n \ge 0$. (ii) If the series of the numbers $\lVert a^n \rVert_A$ converges, then $1 - a$ is invertible with inverse $\sum_{n=0}^{\infty} a^n$; this holds when $\lVert a \rVert_A < 1$. If $|\lambda| > \lVert a \rVert_A$, then $\lambda 1 - a$ is invertible and its inverse has norm at most $(|\lambda| - \lVert a \rVert_A)^{-1}$. (iii) The invertible elements form an open set, on which inversion is continuous. (iv) If $ab = ba$ is invertible, so are $a$ and $b$. (v) $\operatorname{Sp}_A(a)$ is compact and lies in $|\lambda| \le \lVert a \rVert_A$. (vi) For $\lambda, \mu$ outside $\operatorname{Sp}_A(a)$ the resolvent identity $(\lambda 1 - a)^{-1} - (\mu 1 - a)^{-1} = (\mu - \lambda)(\lambda 1 - a)^{-1}(\mu 1 - a)^{-1}$ holds and the two inverses commute. (vii) $\operatorname{Sp}_A(ab) \cup \{0\} = \operatorname{Sp}_A(ba) \cup \{0\}$.
3. (Polynomials) If $p \in \mathbb{C}[X]$ has degree at least $1$, then $\operatorname{Sp}_A(p(a)) = \{p(\lambda) : \lambda \in \operatorname{Sp}_A(a)\}$.
4. (Examples) (i) For a complex Banach space $X \ne \{0_X\}$, $\mathscr{L}(X)$ is a Banach algebra under composition and the operator norm; its invertible elements are the invertible operators and $\operatorname{Sp}_{\mathscr{L}(X)}(T) = \operatorname{Sp}(T)$. (ii) For a nonempty compact space $K$, $C(K, \mathbb{C})$ with pointwise product and uniform norm is a commutative Banach algebra; $f$ is invertible exactly when it has no zero, and its spectrum is $f(K)$. (iii) For a natural number $n$, $M_{n \times n}(\mathbb{C})$ with the norm $\lVert T_Q \rVert_{\mathrm{op}}$ taken on $\mathbb{C}^n$ with the standard inner product is a Banach algebra, and the spectrum of $Q$ is its set of eigenvalues. (iv) $\ell^1(\mathbb{Z})$ over $\mathbb{C}$ with the convolution $(a \ast b)(n) = \sum_{k \in \mathbb{Z}} a(k) b(n-k)$, an absolutely summable sum, is a commutative Banach algebra with unit $e_0$, and $e_k \ast e_l = e_{k+l}$.
5. (Homomorphisms and closed subalgebras) (i) If $\theta : A \to A'$ is an algebra homomorphism into a Banach algebra, then $\operatorname{Sp}_{A'}(\theta(a)) \subseteq \operatorname{Sp}_A(a)$. (ii) A closed subalgebra $B$ is a Banach algebra for the norm of $A$, and $\operatorname{Sp}_A(b) \subseteq \operatorname{Sp}_B(b)$ for $b \in B$. (iii) If $\lambda \in \operatorname{Sp}_B(b)$ lies in the closure of $\mathbb{C} - \operatorname{Sp}_B(b)$, then $\lambda \in \operatorname{Sp}_A(b)$. (iv) If $\operatorname{Sp}_A(b)$ consists of real numbers, then $\operatorname{Sp}_B(b) = \operatorname{Sp}_A(b)$.
6. (Generated closed subalgebra) Let $S \subseteq A$. (i) The closure of the span of all products of finite sequences from $S$, the empty product being $1$, is a closed subalgebra contained in every closed subalgebra that contains $S$; it is denoted $\operatorname{alg}(S)$. (ii) An element commuting with every element of $S$ commutes with every element of $\operatorname{alg}(S)$; if the elements of $S$ commute with each other, $\operatorname{alg}(S)$ is commutative. (iii) If $S$ is the set of values of a sequence, $\operatorname{alg}(S)$ is separable.
7. (Ideals) If $I \ne A$ is a left or a right ideal, then $\lVert 1 - x \rVert_A \ge 1$ for every $x \in I$, and the closure of $I$ is an ideal on the same side and is not $A$.
:::

## 직관

유계 작용소를 다룰 때 벡터를 한 번도 쓰지 않는 논증이 많습니다. 노이만 급수, 가역인 작용소를 조금 바꾸기, 스펙트럼이 닫혀 있다는 것이 그렇습니다. 쓰는 것은 더하기, 곱하기, 노름뿐입니다. 바나흐 대수는 그 셋만 남긴 구조입니다. 그러면 연속함수의 대수나 합성곱의 대수처럼 작용소가 아닌 대상에도 같은 결과를 쓸 수 있습니다.

새로 증명을 되풀이할 필요는 없습니다. 원소 $a$를 "$a$를 왼쪽에서 곱하는 작용소" $L_a$로 바꾸면 노름도 가역인지도 그대로 보존되기 때문입니다. $L_a$의 역이 있으면 그것이 $1$을 보내는 곳이 $a$의 역입니다.

주의할 것은 스펙트럼이 대수에 따라 달라진다는 점입니다. 역이 큰 대수에는 있는데 작은 대수에는 없을 수 있습니다. 그래서 작은 대수로 옮기면 스펙트럼이 커질 수 있습니다. 다만 아무렇게나 커지지는 않습니다. (5)의 (iii)은 새로 생긴 점이 작은 대수에서 본 스펙트럼의 안쪽에만 있다는 말입니다. 큰 대수의 스펙트럼에 뚫려 있던 구멍이 메워지는 모습입니다. 실수만으로 된 스펙트럼에는 메울 구멍이 없습니다.

## 증명

:::idea
(1)에서 $L_a$의 역 $R$가 있으면 $b = R1$이 $ab = 1$을 만족하고, $L_a$가 단사라는 것에서 $ba = 1$도 나온다. 그다음 (2)는 작용소의 정리를 $L_a$에 쓴 것이다. (3)은 $p - \mu$를 일차식의 곱으로 나누어 얻는다. (5)의 (iii)은 역이 연속이라는 것과 $B$가 닫혀 있다는 것을 합친다.
:::

:::hint
(1)의 (ii)에서 $a(ba - 1)$을 계산하라.
:::

:::hint
(4)의 (iv)에서는 $a$를 $\sum_k a(k)U^k$라는 작용소로 바꾸어 보라. $U$는 번호를 하나 미는 작용소이다.
:::

:::hint
(5)의 (iv)에서는 $\operatorname{Sp}_B(b)$의 점에서 허수축 방향으로 곧게 올라가 마지막으로 만나는 점을 보라.
:::

:::proof
**(1).** (i) $x \in A$이면 $\lVert ax \rVert_A \le \lVert a \rVert_A \lVert x \rVert_A$이므로 $L_a \in \mathscr{L}(A)$이고 $\lVert L_a \rVert_{\mathrm{op}} \le \lVert a \rVert_A$이다. $\lVert 1 \rVert_A = 1$이고 $L_a 1 = a$이므로 등호가 성립한다. $L$이 $\mathbb{C}$-대수 준동형이라는 것은 [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 (1)의 (i)이다(그 번호는 유한차원을 가정하지 않는다). $\lVert L_a - L_b \rVert_{\mathrm{op}} = \lVert L_{a-b} \rVert_{\mathrm{op}} = \lVert a - b \rVert_A$이므로 거리를 보존하고 단사이다.

(ii) $a$가 가역원이면 $L_a L_{a^{-1}} = L_{a^{-1}} L_a = L_1 = i_A$이므로 $L_a$는 가역이고 역은 $L_{a^{-1}}$이다. 거꾸로 $R \in \mathscr{L}(A)$가 $L_a$의 역이라 하고 $b = R1$로 두자. $ab = L_a R 1 = 1$이다. 또 $a(ba - 1) = (ab)a - a = 0$이고 $L_a$는 단사이므로 $ba = 1$이다. 마지막으로 $L_{\lambda 1 - a} = \lambda i_A - L_a$이므로 두 스펙트럼이 같다.

**(2).** (i) $L_{a_n}$은 $L_a$로, $L_{b_n}$은 $L_b$로 수렴하므로 [[space-of-bounded-operators|유계 작용소의 공간]]의 (2)의 (iii)에 의해 $L_{a_n b_n}$은 $L_{ab}$로 수렴한다. $L$이 거리를 보존하므로 결론이 나온다. 둘째 문장은 $n = 0$이면 (iii)의 조건이고, $n$에 대한 귀납법과 조건 (ii)에서 나온다.

(ii) $A$는 바나흐 공간이므로 [[absolutely-convergent-series-in-a-normed-space|노름공간의 절대수렴하는 급수]]의 (1)에 의해 합 $s = \sum_{n=0}^{\infty} a^n$이 있다. $L$은 유계 작용소이므로 $\mathscr{L}(A)$에서 $L_s = \sum_{n=0}^{\infty} (L_a)^n$이다. [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (3)의 (i)에 의해 이 작용소는 $i_A - L_a = L_{1-a}$의 역이고, (1)의 (ii)에 의해 $s = (1 - a)^{-1}$이다. $\lVert a \rVert_A < 1$인 경우와 $|\lambda| > \lVert a \rVert_A$인 경우는 같은 항목의 (3)의 (ii)와 (4)의 (ii)를 $L_a$에 쓴 것이다.

(iii) (1)의 (ii)에 의해 $A$의 가역원 전체는 $\mathscr{L}(A)$의 가역인 작용소 전체의, 연속 사상 $L$에 대한 역상이다. 뒤의 집합은 가역인 작용소와 노이만 급수의 (5)에 의해 열린집합이다. 또 $\lVert a^{-1} - b^{-1} \rVert_A = \lVert (L_a)^{-1} - (L_b)^{-1} \rVert_{\mathrm{op}}$이므로 같은 (5)에서 역의 연속이 나온다.

(iv) $L_a L_b = L_b L_a = L_{ab}$가 가역이므로 가역인 작용소와 노이만 급수의 (2)의 (ii)에 의해 $L_a$와 $L_b$가 가역이다. (v) $\operatorname{Sp}(L_a)$는 [[spectrum-of-an-operator|작용소의 스펙트럼]]의 (3)에 의해 닫혀 있고 $|\lambda| \le \lVert L_a \rVert_{\mathrm{op}} = \lVert a \rVert_A$인 점으로 되어 있다. 유계인 닫힌집합이므로 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)에 의해 콤팩트이다. (vi) [[spectrum-is-nonempty|복소 스펙트럼은 공집합이 아니다]]의 (1)을 $L_a$에 쓰고 (1)의 (ii)로 옮긴다. (vii) 작용소의 스펙트럼의 (5)를 $L_a$와 $L_b$에 쓴다.

**(3).** $d = \deg p \ge 1$이고 $\mu \in \mathbb{C}$라 하자. $p - \mu$도 차수가 $d$이다. $\mathbb{C}$는 [[algebraically-closed-field|대수적으로 닫힌 체]]이므로 그 항목의 (1)과 (3)에 의해 $p - \mu$는 [[splitting-field|분해된다]]. 곧 $c \ne 0$과 $\lambda_1, \dots, \lambda_d \in \mathbb{C}$가 있어 $p - \mu = c(X - \lambda_1) \cdots (X - \lambda_d)$이다. $a$를 대입하면
$$
p(a) - \mu 1 = c\,(a - \lambda_1 1) \cdots (a - \lambda_d 1)
$$
이고 오른쪽의 인수는 서로 교환한다. 모든 인수가 가역원이면 곱도 가역원이고, 곱이 가역원이면 (2)의 (iv)를 거듭 써서 모든 인수가 가역원이다. 따라서 $\mu \in \operatorname{Sp}_A(p(a))$인 것은 정확히 어떤 $j$에서 $\lambda_j \in \operatorname{Sp}_A(a)$일 때이다. $\lambda_1, \dots, \lambda_d$는 $p(\lambda) = \mu$인 $\lambda$ 전체이므로(분해체의 (1)의 (ii)) 이것은 $p(\lambda) = \mu$인 $\lambda \in \operatorname{Sp}_A(a)$가 있다는 말이다.

**(4).** (i) $\mathscr{L}(X)$가 바나흐 공간이라는 것과 곱의 노름은 유계 작용소의 공간의 (5)와 (2)이고, $\lVert i_X \rVert_{\mathrm{op}} = 1$은 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (4)이다. 가역인 작용소의 정의가 곧 이 대수의 가역원의 정의이다.

(ii) 유계 함수의 공간의 (4)에 의해 $C(K, \mathbb{C})$는 바나흐 공간이다. 점마다 $|f(s)g(s)| \le \lVert f \rVert_\infty \lVert g \rVert_\infty$이므로 조건 (ii)가 성립하고, $K \ne \emptyset$이므로 상수함수 $1$의 노름은 $1$이다. $fg = 1$이면 $f$는 $0$을 값으로 갖지 않는다. 거꾸로 $f$가 $0$을 값으로 갖지 않으면 $1/f$는 [[continuity-of-complex-operations|복소수 연산의 연속]]에 의해 연속이고 $f$의 역이다. $\lambda - f$가 $0$을 값으로 갖는 것은 정확히 $\lambda \in f(K)$일 때이다.

(iii) $Q$를 $T_Q$로 보내는 함수는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4)와 (5)에 의해 $M_{n \times n}(\mathbb{C})$에서 $L(\mathbb{C}^n, \mathbb{C}^n)$으로 가는 전단사 $\mathbb{C}$-대수 준동형이고, 뒤의 공간은 [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (4)에 의해 $\mathscr{L}(\mathbb{C}^n)$과 같다. (i)의 구조를 이 사상으로 옮긴 것이 진술의 구조이다. 스펙트럼은 작용소의 스펙트럼의 (1)에 의해 고윳값 전체이다.

(iv) $Y = \ell^1(\mathbb{Z})$는 [[completeness-of-lp-spaces|ℓᵖ 공간의 완비성]]에 의해 바나흐 공간이다. 정수 $k$와 $x \in Y$에 대하여 $(U^k x)(n) = x(n - k)$로 정한 $U^k$는 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (8)에 의해 노름을 보존하는 전단사 선형사상 $Y \to Y$이고, $U^k U^l = U^{k+l}$, $U^k e_l = e_{k+l}$, $U^0 = i_Y$이다. $a \in Y$가 유한 개의 점 밖에서 $0$이면 유한 합 $C_a = \sum_k a(k) U^k$가 정해지고 $\lVert C_a \rVert_{\mathrm{op}} \le \sum_k |a(k)| = \lVert a \rVert_{\ell^1}$이다. $a$를 $C_a$로 보내는 이 선형사상은 조밀한 부분공간([[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (4))에서 정의된 유계 작용소이므로 [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 $C \in \mathscr{L}(Y, \mathscr{L}(Y))$로 연장되고 $\lVert C_a \rVert_{\mathrm{op}} \le \lVert a \rVert_{\ell^1}$이다. $C_a e_0 = a$는 유한 개의 점 밖에서 $0$인 $a$에서 성립하고 양쪽이 $a$에 대하여 연속이므로 모든 $a \in Y$에서 성립한다. $\lVert e_0 \rVert_{\ell^1} = 1$이므로 $\lVert C_a \rVert_{\mathrm{op}} = \lVert a \rVert_{\ell^1}$이다.

$\mathcal{C} = \{C_a : a \in Y\}$는 바나흐 공간 $Y$를 노름을 보존하며 옮긴 것이므로 [[banach-space|바나흐 공간]]의 (6)과 (3)에 의해 $\mathscr{L}(Y)$의 닫힌 부분공간이다. $a$, $b$가 유한 개의 점 밖에서 $0$이면 $C_a C_b = C_b C_a$이고 이 작용소는 $U^k$들의 일차결합이므로 $\mathcal{C}$의 원소이다. 곱이 연속이고 $\mathcal{C}$가 닫혀 있으므로 같은 사실이 모든 $a, b \in Y$에서 성립한다. 따라서 $\mathcal{C}$는 $\mathscr{L}(Y)$의 닫힌 부분공간이면서 $C_{e_0} = i_Y$를 원소로 갖고 곱에 닫힌 가환인 대수이다. $C_a C_b = C_c$이면 $c = C_a C_b e_0 = C_a b$이다. 그래서 $a \ast b = C_a b$로 정하면 $\ell^1(\mathbb{Z})$는 $\mathcal{C}$의 구조를 옮겨 받아 가환 바나흐 대수가 되고, 단위원은 $e_0$이며 $e_k \ast e_l = U^k e_l = e_{k+l}$이다.

남은 것은 이 곱의 식이다. $n$을 정하자. $|a(k) b(n - k)| \le \lVert b \rVert_{\ell^1} |a(k)|$이므로 [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수와 유한 부분합]]의 (2)의 (iii)에 의해 진술의 합이 정해지고, $a$에 대한 선형사상으로서 $\lVert b \rVert_{\ell^1} \lVert a \rVert_{\ell^1}$로 어림된다. $(C_a b)(n)$도 $a$에 대하여 선형이고 연속이다. 둘은 유한 개의 점 밖에서 $0$인 $a$에서 같으므로 모든 $a$에서 같다.

**(5).** (i) $c = (\lambda 1 - a)^{-1}$이면 $\theta(c)$는 $\lambda 1 - \theta(a)$의 역이다. (ii) $B$는 바나흐 공간 $A$의 닫힌 부분공간이므로 바나흐 공간이고, 나머지 조건은 $A$에서 물려받는다. 포함 관계는 (i)을 포함 함수 $B \to A$에 쓴 것이다.

(iii) $\lambda \notin \operatorname{Sp}_A(b)$라 가정하고 $c = (\lambda 1 - b)^{-1} \in A$라 하자. $\varepsilon > 0$이라 하자. (2)의 (iii)과 (v)에 의해 $\lambda$에 충분히 가까운 모든 $\mu$에서 $\mu 1 - b$는 $A$의 가역원이고 $\lVert (\mu 1 - b)^{-1} - c \rVert_A < \varepsilon$이다. 그런 $\mu$ 가운데 $\mathbb{C} - \operatorname{Sp}_B(b)$의 점이 있고, 그때 $(\mu 1 - b)^{-1}$은 역이 하나뿐이므로 $B$의 원소이다. 따라서 $c \in \overline{B} = B$이고 $\lambda \notin \operatorname{Sp}_B(b)$이다.

(iv) $\lambda \in \operatorname{Sp}_B(b)$라 하자. $0 \le \operatorname{Im} \lambda$이면 $\eta = i$, 아니면 $\eta = -i$로 둔다. $\{t \ge 0 : \lambda + t\eta \in \operatorname{Sp}_B(b)\}$는 $0$을 원소로 갖고 유계이며 닫혀 있으므로 최댓값 $t_0$이 있다. $\lambda + t_0\eta \in \operatorname{Sp}_B(b)$이고, $t > t_0$이면 $\lambda + t\eta \notin \operatorname{Sp}_B(b)$이므로 (iii)에 의해 $\lambda + t_0\eta \in \operatorname{Sp}_A(b)$이다. 가정에 의해 이 수는 실수이다. $0 \le \operatorname{Im} \lambda$이면 $\operatorname{Im} \lambda + t_0 = 0$에서 $t_0 = 0$이고 $\lambda \in \operatorname{Sp}_A(b)$이다. $\operatorname{Im} \lambda < 0$이면 $\operatorname{Im} \lambda - t_0 < 0$이 되어 모순이므로 이 경우는 없다.

**(6).** (i) 유한한 열의 곱 전체를 $P$, 그것이 생성하는 부분공간을 $W$라 하자. $1 \in P$이고 $P$는 곱에 닫혀 있으므로 $W$는 $S$를 포함하는 부분대수이다. $x, y \in \overline{W}$이고 $x', y' \in W$이면
$$
\begin{aligned}
&\lVert xy - x'y' \rVert_A \\
&\quad \le \lVert x - x' \rVert_A \lVert y \rVert_A \\
&\qquad + \lVert x' \rVert_A \lVert y - y' \rVert_A
\end{aligned}
$$
이므로 $xy \in \overline{W}$이다. $\overline{W}$는 [[normed-space|노름공간]]의 (5)의 (ii)에 의해 부분공간이므로 닫힌 부분대수이다. $S$를 포함하는 닫힌 부분대수는 $P$를, 따라서 $W$와 $\overline{W}$를 포함한다.

(ii) $E \subseteq A$이면 $C_A(E)$는 환의 중심과 중심화, 반대환의 (6)의 (ii)에 의해 부분대수이고, 곱이 연속이므로 닫혀 있다. $b$가 $S$와 교환하면 $S \subseteq C_A(\{b\})$이므로 (i)에 의해 $\operatorname{alg}(S) \subseteq C_A(\{b\})$이다. $S$의 원소가 서로 교환한다고 하자. 방금 보인 것을 $b \in S$마다 쓰면 $S \subseteq C_A(\operatorname{alg}(S))$이고, 다시 (i)에 의해 $\operatorname{alg}(S) \subseteq C_A(\operatorname{alg}(S))$이다.

(iii) [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 함수 $\pi$, $\kappa_1$, $\kappa_2$를 쓴다. 그 (4)에 의해 $\kappa_1(m) \le m$이므로 $w_1 = 1$이고
$$
w_{m+1} = w_{\kappa_1(m)}\, s_{\kappa_2(m)}
$$
인 수열 $(w_m)$이 재귀적으로 정해진다($m$번째 단계까지의 유한한 열을 값으로 하여 [[recursion-theorem|재귀 정리]]를 쓴다). 모든 $w_m$은 $S$의 원소의 유한한 열의 곱이다. 또 $\{w_m : m \in \mathbb{N}\}$은 $1$을 원소로 갖고, $w_k s_n = w_{\pi(k,n)+1}$이므로 오른쪽에서 $s_n$을 곱하는 것에 닫혀 있다. 그래서 유한한 열의 곱을 모두 원소로 갖는다. 곧 $(w_m)$의 일차결합 전체가 $W$이고 $\operatorname{alg}(S) = \overline{W}$이므로 [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (7)에 의해 가분이다.

**(7).** $x \in I$이고 $\lVert 1 - x \rVert_A < 1$이면 (2)의 (ii)에 의해 $x = 1 - (1 - x)$는 가역원이다. 그러면 $I$가 왼쪽 아이디얼일 때 $1 = x^{-1}x \in I$, 오른쪽 아이디얼일 때 $1 = xx^{-1} \in I$이므로 $I = A$가 되어 모순이다. $\overline{I}$는 부분공간의 폐포이므로 부분공간이고, $\lVert cx - cx' \rVert_A \le \lVert c \rVert_A \lVert x - x' \rVert_A$와 오른쪽의 같은 부등식에서 같은 쪽의 아이디얼이다. $\overline{I}$의 모든 원소 $x$에서도 $\lVert 1 - x \rVert_A \ge 1$이므로 $1 \notin \overline{I}$이다.
:::

## 예시와 반례

:::example[합성곱으로 쓴 다항식의 곱]
$\ell^1(\mathbb{Z})$에서 $a = e_0 + 2e_1$, $b = 3e_0 - e_1$이라 합시다. $a \ast b = 3e_0 + 5e_1 - 2e_2$입니다. 이것은 $(1 + 2z)(3 - z) = 3 + 5z - 2z^2$의 계수입니다. 노름은 차례로 $3$, $4$, $10$이고 $10 \le 3 \cdot 4$입니다.
:::

:::example[연속함수의 대수에서 본 다항식의 스펙트럼]
$K = [-1, 2]$이고 $f(t) = t$이면 $C(K, \mathbb{C})$에서 $f$의 스펙트럼은 $[-1, 2]$입니다. $p = X^2$이면 $p(f)$는 $t^2$이고 그 스펙트럼은 상 $[0, 4]$입니다. (3)이 말하는 $\{\lambda^2 : -1 \le \lambda \le 2\}$와 같습니다.
:::

:::counterexample[작은 대수로 옮기면 메워지는 구멍]
$A = \ell^1(\mathbb{Z})$이고 $B$가 모든 음의 정수 $n$에서 $b(n) = 0$인 $b$ 전체의 집합이라 합시다. $B$는 닫힌 부분대수입니다. $e_1$은 $A$에서 역 $e_{-1}$을 갖지만 $e_{-1} \notin B$입니다.

$A$에서는 $\operatorname{Sp}_A(e_1)$의 원소가 모두 $|\lambda| \le 1$입니다. $|\lambda| < 1$이면 $\lambda e_0 - e_1 = -e_1 \ast (e_0 - \lambda e_{-1})$이고 $\lVert \lambda e_{-1} \rVert_{\ell^1} < 1$이므로 가역원입니다. 그래서 $\operatorname{Sp}_A(e_1)$은 단위원에 포함됩니다. $B$에서는 다릅니다. $|\lambda| < 1$이고 $(\lambda e_0 - e_1) \ast b = e_0$인 $b \in B$가 있다고 합시다. $0$번째 좌표에서 $\lambda b(0) = 1$이므로 $\lambda \ne 0$이고, 그다음 좌표들에서 $b(n) = \lambda^{-n-1}$입니다. 이 값은 $0$으로 가지 않으므로 $b \in \ell^1(\mathbb{Z})$에 어긋납니다. $\operatorname{Sp}_B(e_1)$은 닫힌 단위원판 전체입니다.
:::

:::counterexample[노름만 바꾼 대수]
$\mathbb{C}$에 노름 $\lVert z \rVert = 2|z|$를 주면 바나흐 공간이고 $\lVert zw \rVert = 2|z||w| \le 4|z||w| = \lVert z \rVert \lVert w \rVert$입니다. 조건 (i)과 (ii)는 성립하지만 $\lVert 1 \rVert = 2$이므로 이 항목의 뜻으로는 바나흐 대수가 아닙니다. 이때 $\lVert L_z \rVert_{\mathrm{op}} = |z|$이므로 (1)의 (i)이 깨집니다.
:::

## 확인 질문

:::check[(3)에서 상수 다항식을 빼 놓은 까닭은 무엇인가?]
$p = c$가 상수이면 $p(a) = c1$이고 $\operatorname{Sp}_A(c1) = \{c\}$입니다. 오른쪽의 $\{p(\lambda) : \lambda \in \operatorname{Sp}_A(a)\}$가 $\{c\}$이려면 $\operatorname{Sp}_A(a)$가 공집합이 아니어야 합니다. 이 항목에서는 그것을 증명하지 않았습니다.
:::

:::check[$ab = 1$이면 $a$는 가역원인가?]
아닐 수 있습니다. $\mathscr{L}(\ell^2(\mathbb{N}))$에서 왼쪽 밀기와 오른쪽 밀기의 곱은 $i$이지만 둘 다 가역이 아닙니다. (2)의 (iv)에는 $ab = ba$라는 가정이 있습니다. (1)의 (ii)의 증명은 $L_a$가 단사라는 것을 함께 써서 한쪽 역을 양쪽 역으로 만듭니다.
:::
