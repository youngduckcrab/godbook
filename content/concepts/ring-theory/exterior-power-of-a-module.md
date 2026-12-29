---
title: 교대 사상과 외거듭제곱
title_en: Alternating Maps and Exterior Powers of a Module
aliases: [교대 사상, 교대인 여러 자리 선형사상, 외거듭제곱, 외거듭제곱의 보편 성질, 반대칭인 여러 자리 선형사상, alternating map, exterior power, antisymmetric multilinear map]
kind: theorem
field: ring-theory
msc: ["15A75", "13C05"]
level: undergrad
summary: "두 자리의 원소가 같으면 값이 0 인 여러 자리 선형사상을 교대 사상이라 하고, 이것을 준동형으로 바꾸는 가군이 외거듭제곱이다. 교대인지는 이웃한 두 자리만 보면 알 수 있고, 자리를 치환으로 옮기면 값에 치환의 부호가 붙는다. n개의 원소로 생성되는 가군의 k번째 외거듭제곱은 k가 n보다 크면 0 이다. 준동형과 스칼라의 확대에서의 모습을 정하고, 반대칭인 사상, ℝⁿ 위의 교대형식, 복소수 위의 교대 텐서와 비교한다."
requires: [finite-preimages-lemma, number-of-subsets-of-given-size, increasing-listing-of-finite-set, symmetric-group, cycle-permutation, product-of-transpositions, sign-of-a-permutation, ring-basic-properties, ring-homomorphism, integers-modulo-n, linear-map, alternating-form, module, module-homomorphism, kernel-and-image-of-module-homomorphism, modules-vector-spaces-and-abelian-groups, quotient-module, first-isomorphism-theorem-for-modules, generated-submodule, independence-and-basis-of-modules, module-of-homomorphisms, exact-sequence-of-modules, complex-field, tensor-product-of-vector-spaces, symmetric-and-alternating-tensors, tensor-product-of-modules, extension-of-scalars, tensor-power-of-a-module, symmetric-algebra-of-a-module]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tensor algebra 절(Section 00DM)의 외대수의 정의, algebra.tex:2191–2202; Lemma 00DP, algebra.tex:2270–2351"
    checked: original
    note: "출처는 외대수를 텐서 대수를 x ⊗ x 가 생성한 양쪽 아이디얼로 나눈 것으로 정하고, x₁ ∧ … ∧ xₙ 이 자리마다 선형이며 두 항이 같으면 0 이고 외거듭제곱을 생성한다고 증명 없이 적는다. 이 항목은 차수마다 따로, 이웃한 두 항이 같은 순수 텐서로 나누어 정한다. 00DP 의 첫째 완전열은 생성원만 써서, 두 자리를 맞바꾼 텐서의 합과 두 자리가 같은 텐서로 텐서 거듭제곱을 나눈 것이 외거듭제곱이라고 적고 증명을 생략한다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "2장 5절, Exterior powers of a module, p.41–42; 4장 4절, Proposition 4.9 의 1, p.194; 스칼라의 확대에 관한 말, p.197"
    checked: original
    note: "출처는 외거듭제곱을 교대인 여러 자리 선형사상의 보편 성질로 정하고, 그것이 있다는 것은 4장의 텐서곱에서와 비슷한 고찰에서 나온다고 적는다. 준동형의 외거듭제곱과 합성의 보존은 p.42 에 있다. (3)의 (ii)의 생성원은 유한 표시 가군에 대해 p.194 에 있다. 스칼라의 확대가 외거듭제곱의 구성과 교환된다는 것은 p.197 에 있고, (5)가 그것이다."
  - ref: mathlib4-modules
    loc: "Mathlib/LinearAlgebra/ExteriorPower/Basic.lean, alternatingMapLinearEquiv (Basic.lean:209), map (Basic.lean:257)"
    checked: original
    note: "출처는 교대 사상과 외거듭제곱에서 나가는 준동형 사이의 선형 동형을 보편 성질로 적는다. (2)와 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $N$, $P$, $L$이 $R$-가군이라 하자. $R$-준동형, 동형사상, 항등함수는 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$는 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 몫가군은 [[quotient-module|몫가군]]의 것이다. 부분집합이 생성한 부분가군은 [[tensor-product-of-modules|가군의 텐서곱]]의 것이고, 유한생성과 순환은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. $k$자리 선형사상, $M^k$, $\mathsf{T}^k(M)$, 순수 텐서, $\mathsf{T}^k(\varphi)$는 [[tensor-power-of-a-module|여러 자리 선형사상과 텐서 거듭제곱]]의 것이다. 아래에서 $k$, $n$은 $0$ 이상인 정수이다.

**부호.** $S_{\{1, \dots, k\}}$는 [[symmetric-group|대칭군]]이고 $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]이다. $\sigma \in S_{\{1, \dots, k\}}$의 부호는 실수 $1$이나 $-1$이다. $R$의 원소나 $R$-가군의 원소가 있는 식에 쓴 $\operatorname{sgn} \sigma$는, 부호가 $1$이면 $R$의 원소 $1$, 부호가 $-1$이면 $R$의 원소 $-1$을 뜻한다. $R$에서도 $(-1)(-1) = 1$이므로([[ring-basic-properties|환의 기본 성질]]의 (6)) 이렇게 읽어도 $\operatorname{sgn}(\sigma\pi) = \operatorname{sgn} \sigma \cdot \operatorname{sgn} \pi$이다.

**교대 사상.** $k$자리 선형사상 $\gamma : M^k \to P$가 **교대 사상**(alternating map)인 것은 정확히, $p \ne q$인 어떤 $p, q \in \{1, \dots, k\}$에서 $x_p = x_q$인 모든 $x \in M^k$에서 $\gamma(x_1, \dots, x_k) = 0$일 때이다. $k \le 1$이면 모든 $k$자리 선형사상이 교대 사상이다.

**외거듭제곱.** $k \ge 2$일 때, $1 \le i \le k - 1$인 어떤 $i$에서 $x_i = x_{i+1}$인 $x \in M^k$의 순수 텐서 $x_1 \otimes \cdots \otimes x_k$ 전체가 생성한 $\mathsf{T}^k(M)$의 부분가군을 $E_k(M)$이라 하고
$$
\textstyle\bigwedge^k_R M = \mathsf{T}^k_R(M)/E_k(M)
$$
을 $M$의 $k$번째 **외거듭제곱**(exterior power)이라 한다. $\bigwedge^0_R M = R$, $\bigwedge^1_R M = M$으로 정하고, $k \le 1$이면 $E_k(M) = \{0\}$으로 둔다. $\pi_k : \mathsf{T}^k(M) \to \bigwedge^k_R M$은 $k \ge 2$이면 표준 준동형, $k \le 1$이면 항등함수이다. $\pi_k(x_1 \otimes \cdots \otimes x_k)$를 $x_1 \wedge \cdots \wedge x_k$로 쓴다. $k = 0$이면 $1 \in R$이고 $k = 1$이면 $x_1$이다. $R$가 분명하면 $\bigwedge^k M$으로 줄여 쓴다.

기호를 다음과 같이 구별한다. 복소수체 위의 유한차원 벡터공간 $V$에서 [[symmetric-and-alternating-tensors|대칭 텐서와 교대 텐서]]의 $\wedge^2 V$는 $V \otimes V$의 부분공간이고, 여기의 몫가군 $\bigwedge^2_{\mathbb{C}} V$와는 다른 집합이다. 둘은 (8)에서 비교한다. 교대형식 사이의 쐐기곱 $\alpha \wedge \beta$는 $\mathbb{R}^n$의 벡터의 열에서 값을 갖는 함수이고, 여기의 $x_1 \wedge \cdots \wedge x_k$는 $\bigwedge^k M$의 원소이다.

**번호로 고른 원소.** $x_1, \dots, x_n$이 $M$의 원소의 열이고 $I \in \mathscr{P}_k(\{1, \dots, n\})$, 곧 $I$가 $\{1, \dots, n\}$의 [[number-of-subsets-of-given-size|원소가 k개인 부분집합]]이라 하자. $k \ge 1$이면 $I$의 [[increasing-listing-of-finite-set|크기순 나열]]을 $i_1 < \cdots < i_k$로 쓰고
$$
x_I = x_{i_1} \wedge \cdots \wedge x_{i_k} \in \textstyle\bigwedge^k M
$$
로 정한다. $k = 0$이면 $x_\emptyset = 1 \in R$이다.

다음이 성립한다.

1. (이웃한 두 자리와 부호) $\gamma : M^k \to P$가 $k$자리 선형사상이라 하자.
   - (i) $\gamma$가 교대 사상인 것은 정확히, $1 \le i \le k - 1$인 어떤 $i$에서 $x_i = x_{i+1}$인 모든 $x \in M^k$에서 $\gamma(x_1, \dots, x_k) = 0$일 때이다.
   - (ii) $\gamma$가 교대 사상이고 $p \ne q$이면, $x \in M^k$의 $p$번째 항과 $q$번째 항을 맞바꾼 열에서의 $\gamma$의 값은 $-\gamma(x_1, \dots, x_k)$이다.
   - (iii) $\gamma$가 교대 사상이면 모든 $\sigma \in S_{\{1, \dots, k\}}$와 $x \in M^k$에서
     $$
     \begin{aligned}
     &\gamma(x_{\sigma(1)}, \dots, x_{\sigma(k)}) \\
     &\quad = \operatorname{sgn} \sigma \cdot \gamma(x_1, \dots, x_k)
     \end{aligned}
     $$
     이다.
   - (iv) $\gamma$가 교대 사상이고, $x \in M^k$의 어떤 항이 나머지 항들의 $R$-일차결합이면 $\gamma(x_1, \dots, x_k) = 0$이다.
2. (보편 성질)
   - (i) $x$를 $x_1 \wedge \cdots \wedge x_k$로 보내는 함수 $M^k \to \bigwedge^k M$은 교대 사상이고, $x_1 \wedge \cdots \wedge x_k$ 꼴의 원소 전체는 $\bigwedge^k M$을 생성한다.
   - (ii) $\gamma : M^k \to P$가 교대 사상이면, 모든 $x \in M^k$에서 $x_1 \wedge \cdots \wedge x_k$를 $\gamma(x_1, \dots, x_k)$로 보내는 $R$-준동형 $\bar{\gamma} : \bigwedge^k M \to P$가 정확히 하나 있다.
   - (iii) 거꾸로 $h : \bigwedge^k M \to P$가 $R$-준동형이면 $x$를 $h(x_1 \wedge \cdots \wedge x_k)$로 보내는 함수는 교대 사상이고, 이것에 (ii)를 써서 얻는 준동형은 $h$이다. $\gamma, \gamma' : M^k \to P$가 교대 사상이고 $r \in R$, $\theta : P \to L$이 $R$-준동형이면 $r\gamma + \gamma'$과 $\theta \circ \gamma$도 교대 사상이고, 대응하는 준동형은 $r\bar{\gamma} + \bar{\gamma}'$과 $\theta \circ \bar{\gamma}$이다.
3. (생성원)
   - (i) $E \subseteq M$이 $M$을 생성하면, 모든 $x_j$가 $E$에 속하는 $x_1 \wedge \cdots \wedge x_k$ 전체는 $\bigwedge^k M$을 생성한다.
   - (ii) $x_1, \dots, x_n$이 $M$을 생성하면, $I \in \mathscr{P}_k(\{1, \dots, n\})$에 대한 $x_I$ 전체는 $\bigwedge^k M$을 생성한다. 따라서 $M$이 유한생성이면 $\bigwedge^k M$도 유한생성이고, $k > n$이면 $\bigwedge^k M$은 영가군이다. 특히 $M$이 순환 가군이고 $k \ge 2$이면 $\bigwedge^k M$은 영가군이고, $M$이 영가군이고 $k \ge 1$이면 $\bigwedge^k M$은 영가군이다.
4. (준동형) $\varphi : M \to N$이 $R$-준동형이면, 모든 $x \in M^k$에서 $x_1 \wedge \cdots \wedge x_k$를 $\varphi(x_1) \wedge \cdots \wedge \varphi(x_k)$로 보내는 $R$-준동형 $\bigwedge^k \varphi : \bigwedge^k M \to \bigwedge^k N$이 정확히 하나 있다. $\bigwedge^0 \varphi$는 $R$의 항등함수이고 $\bigwedge^1 \varphi = \varphi$이다.
   - (i) 항등함수에는 항등함수가 대응하고, $\psi : N \to P$도 $R$-준동형이면 $\bigwedge^k(\psi \circ \varphi) = \bigwedge^k \psi \circ \bigwedge^k \varphi$이다. 따라서 $\varphi$가 동형사상이면 $\bigwedge^k \varphi$도 동형사상이다. $r \in R$이면 $\bigwedge^k(r\varphi) = r^k \bigwedge^k \varphi$이다.
   - (ii) $\mathsf{T}^k(\varphi)(E_k(M)) \subseteq E_k(N)$이다. $\varphi$가 전사이면 $\mathsf{T}^k(\varphi)(E_k(M)) = E_k(N)$이고 $\bigwedge^k \varphi$는 전사이다.
5. (스칼라의 확대) $S$가 단위원을 갖는 가환환이고 $\eta : R \to S$가 $\eta(1) = 1$인 [[ring-homomorphism|환 준동형]]이면, 모든 $x \in M^k$에서 $1 \otimes (x_1 \wedge \cdots \wedge x_k)$를 $(1 \otimes x_1) \wedge \cdots \wedge (1 \otimes x_k)$로 보내는 $S$-준동형
   $$
   S \otimes_R \textstyle\bigwedge^k_R M \to \bigwedge^k_S(S \otimes_R M)
   $$
   이 정확히 하나 있고, 그것은 $S$-가군의 동형사상이다. 왼쪽과 $S \otimes_R M$은 [[extension-of-scalars|스칼라의 확대]]이다.
6. (반대칭과의 차이) $k$자리 선형사상 $\gamma : M^k \to P$가 **반대칭**(antisymmetric)인 것은 정확히 모든 $x \in M^k$와 모든 $p \ne q$에서, $x$의 $p$번째 항과 $q$번째 항을 맞바꾼 열에서의 $\gamma$의 값이 $-\gamma(x_1, \dots, x_k)$일 때이다. 아래에서 $2$는 $R$의 원소 $1 + 1$이다.
   - (i) 교대 사상은 반대칭이다.
   - (ii) $2y = 0$인 $y \in P$가 $0$뿐이면, $P$로 가는 반대칭인 $k$자리 선형사상은 교대 사상이다. $2$가 $R$의 가역원이면 모든 $P$에서 그렇다.
   - (iii) $R = \mathbb{Z}_2$([[integers-modulo-n|법 n의 정수]])이고 $M = P = R$이면, $\gamma(x, y) = xy$인 $\gamma : M^2 \to P$는 반대칭인 $2$자리 선형사상이지만 교대 사상이 아니다.
7. ($\mathbb{R}^n$ 위의 교대형식) $R = \mathbb{R}$이고 $n \ge 1$이라 하자. $\operatorname{Alt}^k(\mathbb{R}^n)$은 [[alternating-form|교대형식]]의 것이다. $k \ge 1$이면 $h$를, $(v_1, \dots, v_k)$에서의 값이 $h(v_1 \wedge \cdots \wedge v_k)$인 함수로 보내고, $k = 0$이면 $h$를 $h(1)$로 보내는 함수
   $$
   \begin{aligned}
   &\operatorname{ModHom}_{\mathbb{R}}\bigl(\textstyle\bigwedge^k_{\mathbb{R}} \mathbb{R}^n, \mathbb{R}\bigr) \\
   &\quad \to \operatorname{Alt}^k(\mathbb{R}^n)
   \end{aligned}
   $$
   은 $\mathbb{R}$-가군의 동형사상이다. $\operatorname{ModHom}$은 [[module-of-homomorphisms|준동형의 가군]]의 것이다.
8. (교대 텐서와의 비교) $V$가 [[complex-field|복소수체]] $\mathbb{C}$ 위의 유한차원 벡터공간이면, 모든 $v, w \in V$에서 $v \wedge w$를 $v \otimes w - w \otimes v$로 보내는 $\mathbb{C}$-준동형 $\bigwedge^2_{\mathbb{C}} V \to V \otimes V$가 정확히 하나 있다. 이것은 단사이고 그 상은 교대 텐서의 공간 $\wedge^2 V$이다. 여기서 $V \otimes V$는 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $N$, $P$, $L$ be $R$-modules. $R$-homomorphisms, isomorphisms, and identity functions are those of module homomorphisms, $\operatorname{Ker}$ is that of the kernel and image of a module homomorphism, and quotient modules are those of quotient modules. The submodule generated by a subset is that of the tensor product of modules, and finitely generated and cyclic are those of generated submodules. Multilinear maps in $k$ variables, $M^k$, $\mathsf{T}^k(M)$, pure tensors, and $\mathsf{T}^k(\varphi)$ are those of multilinear maps and tensor powers of a module. Below, $k$ and $n$ are integers with value at least $0$.

**Signs.** $S_{\{1, \dots, k\}}$ is the symmetric group and $\operatorname{sgn}$ is the sign of a permutation. The sign of $\sigma \in S_{\{1, \dots, k\}}$ is the real number $1$ or $-1$. In an expression containing elements of $R$ or of an $R$-module, $\operatorname{sgn} \sigma$ means the element $1$ of $R$ if the sign is $1$ and the element $-1$ of $R$ if the sign is $-1$. Since $(-1)(-1) = 1$ also in $R$ (basic properties of rings (6)), we still have $\operatorname{sgn}(\sigma\pi) = \operatorname{sgn} \sigma \cdot \operatorname{sgn} \pi$ with this reading.

**Alternating maps.** A multilinear map $\gamma : M^k \to P$ in $k$ variables is an **alternating map** if and only if $\gamma(x_1, \dots, x_k) = 0$ for every $x \in M^k$ with $x_p = x_q$ for some $p, q \in \{1, \dots, k\}$, $p \ne q$. If $k \le 1$, every multilinear map in $k$ variables is alternating.

**Exterior powers.** Let $k \ge 2$, and let $E_k(M)$ be the submodule of $\mathsf{T}^k(M)$ generated by all pure tensors $x_1 \otimes \cdots \otimes x_k$ of $x \in M^k$ with $x_i = x_{i+1}$ for some $i$, $1 \le i \le k - 1$. Then
$$
\textstyle\bigwedge^k_R M = \mathsf{T}^k_R(M)/E_k(M)
$$
is called the $k$th **exterior power** of $M$. We put $\bigwedge^0_R M = R$, $\bigwedge^1_R M = M$, and $E_k(M) = \{0\}$ for $k \le 1$. The map $\pi_k : \mathsf{T}^k(M) \to \bigwedge^k_R M$ is the canonical homomorphism if $k \ge 2$ and the identity function if $k \le 1$. We write $x_1 \wedge \cdots \wedge x_k$ for $\pi_k(x_1 \otimes \cdots \otimes x_k)$. This is $1 \in R$ if $k = 0$ and $x_1$ if $k = 1$. When $R$ is clear we write $\bigwedge^k M$.

The symbols are distinguished as follows. For a finite-dimensional vector space $V$ over the field of complex numbers, the $\wedge^2 V$ of symmetric and alternating tensors is a subspace of $V \otimes V$ and is a different set from the quotient module $\bigwedge^2_{\mathbb{C}} V$ here. The two are compared in (8). The wedge product $\alpha \wedge \beta$ of alternating forms is a function taking values at sequences of vectors of $\mathbb{R}^n$, while $x_1 \wedge \cdots \wedge x_k$ here is an element of $\bigwedge^k M$.

**Elements selected by indices.** Let $x_1, \dots, x_n$ be a sequence of elements of $M$ and $I \in \mathscr{P}_k(\{1, \dots, n\})$, that is, let $I$ be a subset of $\{1, \dots, n\}$ with $k$ elements. If $k \ge 1$, write the listing of $I$ in increasing order as $i_1 < \cdots < i_k$ and put
$$
x_I = x_{i_1} \wedge \cdots \wedge x_{i_k} \in \textstyle\bigwedge^k M.
$$
If $k = 0$, then $x_\emptyset = 1 \in R$.

The following hold.

1. (Adjacent places and signs) Let $\gamma : M^k \to P$ be a multilinear map in $k$ variables.
   - (i) $\gamma$ is alternating if and only if $\gamma(x_1, \dots, x_k) = 0$ for every $x \in M^k$ with $x_i = x_{i+1}$ for some $i$, $1 \le i \le k - 1$.
   - (ii) If $\gamma$ is alternating and $p \ne q$, the value of $\gamma$ at the sequence obtained from $x \in M^k$ by exchanging the $p$th and $q$th terms is $-\gamma(x_1, \dots, x_k)$.
   - (iii) If $\gamma$ is alternating, then
     $$
     \begin{aligned}
     &\gamma(x_{\sigma(1)}, \dots, x_{\sigma(k)}) \\
     &\quad = \operatorname{sgn} \sigma \cdot \gamma(x_1, \dots, x_k)
     \end{aligned}
     $$
     for all $\sigma \in S_{\{1, \dots, k\}}$ and $x \in M^k$.
   - (iv) If $\gamma$ is alternating and some term of $x \in M^k$ is an $R$-linear combination of the other terms, then $\gamma(x_1, \dots, x_k) = 0$.
2. (Universal property)
   - (i) The function $M^k \to \bigwedge^k M$ sending $x$ to $x_1 \wedge \cdots \wedge x_k$ is alternating, and the elements of the form $x_1 \wedge \cdots \wedge x_k$ generate $\bigwedge^k M$.
   - (ii) If $\gamma : M^k \to P$ is alternating, there is exactly one $R$-homomorphism $\bar{\gamma} : \bigwedge^k M \to P$ sending $x_1 \wedge \cdots \wedge x_k$ to $\gamma(x_1, \dots, x_k)$ for all $x \in M^k$.
   - (iii) Conversely, if $h : \bigwedge^k M \to P$ is an $R$-homomorphism, the function sending $x$ to $h(x_1 \wedge \cdots \wedge x_k)$ is alternating, and the homomorphism obtained from it by (ii) is $h$. If $\gamma, \gamma' : M^k \to P$ are alternating, $r \in R$, and $\theta : P \to L$ is an $R$-homomorphism, then $r\gamma + \gamma'$ and $\theta \circ \gamma$ are also alternating, and the corresponding homomorphisms are $r\bar{\gamma} + \bar{\gamma}'$ and $\theta \circ \bar{\gamma}$.
3. (Generators)
   - (i) If $E \subseteq M$ generates $M$, then the elements $x_1 \wedge \cdots \wedge x_k$ with every $x_j$ in $E$ generate $\bigwedge^k M$.
   - (ii) If $x_1, \dots, x_n$ generate $M$, then the elements $x_I$ for $I \in \mathscr{P}_k(\{1, \dots, n\})$ generate $\bigwedge^k M$. Hence if $M$ is finitely generated, so is $\bigwedge^k M$, and if $k > n$, then $\bigwedge^k M$ is the zero module. In particular, $\bigwedge^k M$ is the zero module if $M$ is cyclic and $k \ge 2$, and also if $M$ is the zero module and $k \ge 1$.
4. (Homomorphisms) If $\varphi : M \to N$ is an $R$-homomorphism, there is exactly one $R$-homomorphism $\bigwedge^k \varphi : \bigwedge^k M \to \bigwedge^k N$ sending $x_1 \wedge \cdots \wedge x_k$ to $\varphi(x_1) \wedge \cdots \wedge \varphi(x_k)$ for all $x \in M^k$. The map $\bigwedge^0 \varphi$ is the identity function of $R$, and $\bigwedge^1 \varphi = \varphi$.
   - (i) Identity functions correspond to identity functions, and if $\psi : N \to P$ is also an $R$-homomorphism, then $\bigwedge^k(\psi \circ \varphi) = \bigwedge^k \psi \circ \bigwedge^k \varphi$. Hence if $\varphi$ is an isomorphism, so is $\bigwedge^k \varphi$. If $r \in R$, then $\bigwedge^k(r\varphi) = r^k \bigwedge^k \varphi$.
   - (ii) $\mathsf{T}^k(\varphi)(E_k(M)) \subseteq E_k(N)$. If $\varphi$ is surjective, then $\mathsf{T}^k(\varphi)(E_k(M)) = E_k(N)$ and $\bigwedge^k \varphi$ is surjective.
5. (Extension of scalars) If $S$ is a commutative ring with identity and $\eta : R \to S$ is a ring homomorphism with $\eta(1) = 1$, there is exactly one $S$-homomorphism
   $$
   S \otimes_R \textstyle\bigwedge^k_R M \to \bigwedge^k_S(S \otimes_R M)
   $$
   sending $1 \otimes (x_1 \wedge \cdots \wedge x_k)$ to $(1 \otimes x_1) \wedge \cdots \wedge (1 \otimes x_k)$ for all $x \in M^k$, and it is an isomorphism of $S$-modules. The left-hand side and $S \otimes_R M$ are extensions of scalars.
6. (Difference from antisymmetry) A multilinear map $\gamma : M^k \to P$ in $k$ variables is **antisymmetric** if and only if, for all $x \in M^k$ and all $p \ne q$, the value of $\gamma$ at the sequence obtained from $x$ by exchanging the $p$th and $q$th terms is $-\gamma(x_1, \dots, x_k)$. Below, $2$ is the element $1 + 1$ of $R$.
   - (i) Alternating maps are antisymmetric.
   - (ii) If $0$ is the only $y \in P$ with $2y = 0$, then every antisymmetric multilinear map in $k$ variables to $P$ is alternating. If $2$ is a unit of $R$, this holds for every $P$.
   - (iii) If $R = \mathbb{Z}_2$ (the integers modulo $n$) and $M = P = R$, the map $\gamma : M^2 \to P$ with $\gamma(x, y) = xy$ is an antisymmetric multilinear map in $2$ variables but is not alternating.
7. (Alternating forms on $\mathbb{R}^n$) Let $R = \mathbb{R}$ and $n \ge 1$. $\operatorname{Alt}^k(\mathbb{R}^n)$ is that of alternating forms. The function
   $$
   \begin{aligned}
   &\operatorname{ModHom}_{\mathbb{R}}\bigl(\textstyle\bigwedge^k_{\mathbb{R}} \mathbb{R}^n, \mathbb{R}\bigr) \\
   &\quad \to \operatorname{Alt}^k(\mathbb{R}^n)
   \end{aligned}
   $$
   sending $h$ to the function with value $h(v_1 \wedge \cdots \wedge v_k)$ at $(v_1, \dots, v_k)$ if $k \ge 1$, and to $h(1)$ if $k = 0$, is an isomorphism of $\mathbb{R}$-modules. $\operatorname{ModHom}$ is that of the module of homomorphisms.
8. (Comparison with alternating tensors) If $V$ is a finite-dimensional vector space over the field $\mathbb{C}$ of complex numbers, there is exactly one $\mathbb{C}$-homomorphism $\bigwedge^2_{\mathbb{C}} V \to V \otimes V$ sending $v \wedge w$ to $v \otimes w - w \otimes v$ for all $v, w \in V$. It is injective, and its image is the space $\wedge^2 V$ of alternating tensors. Here $V \otimes V$ is the tensor product of vector spaces.
:::

## 직관

행렬식을 행들의 함수로 보면 두 가지 성질이 눈에 띕니다. 한 행만 움직이면 선형이고, 두 행이 같으면 $0$입니다. 교대 사상은 이 두 성질만 남긴 것입니다. 원소 $k$개가 만드는 "부호 있는 부피"를 재는 함수라고 생각하면, 같은 방향이 두 번 들어간 도형의 부피가 $0$이라는 것이 두 번째 조건입니다.

외거듭제곱 $\bigwedge^k M$은 그런 함수를 모두 준동형으로 바꾸어 주는 가군입니다. $x_1 \wedge \cdots \wedge x_k$는 재기 전의 도형 자체에 해당하고, 교대 사상 $\gamma$는 그 도형을 재는 자 $\bar{\gamma}$에 해당합니다. [[symmetric-algebra-of-a-module|대칭 거듭제곱]]에서는 텐서의 두 자리를 맞바꾼 것을 같다고 보았고, 여기에서는 이웃한 두 자리가 같은 텐서를 버립니다.

자리를 맞바꾸면 부호가 바뀐다는 것은 따로 요구하지 않아도 나옵니다. $x + y$를 두 자리에 넣은 값이 $0$인데, 펼치면 $x$가 두 번 들어간 항과 $y$가 두 번 들어간 항이 사라지고 순서만 다른 두 항이 남기 때문입니다. 거꾸로 부호가 바뀐다는 것에서 "같으면 $0$"을 얻으려면 $\gamma = -\gamma$, 곧 $2\gamma = 0$에서 $2$를 지울 수 있어야 합니다. 그래서 $2$로 나눌 수 없는 환까지 다루려면 부호가 아니라 "같으면 $0$"을 정의로 삼는 것이 낫습니다.

$n$개의 원소로 생성되는 가군에서는 서로 다른 생성원을 $k$개 골라 크기순으로 늘어놓은 것만 보면 됩니다. $k > n$이면 고를 수가 없으므로 $\bigwedge^k M = 0$입니다. $x_I$들이 일차독립이라는 말은 아닙니다. (3)은 생성한다는 것만 말합니다.

## 증명

:::idea
$\gamma$의 두 자리만 움직이면 쌍선형사상이고, $\beta(u, u) = 0$이면 $\beta(u, v) = -\beta(v, u)$이다. 이웃한 두 자리의 맞바꿈으로 같은 두 원소를 이웃하게 옮기면 (1)이 나온다. 나머지는 텐서 거듭제곱의 성질을 $E_k(M)$으로 나눈 몫으로 옮긴 것이다.
:::

:::hint
$x_p = x_q$이고 $q - p \ge 2$이면 $q - 1$번째 항과 $q$번째 항을 맞바꾸어 보라. 같은 두 원소의 거리가 $1$만큼 줄어든다.
:::

:::hint
(5)에서는 $S \otimes_R M$의 원소 $u = \sum_a s_a(1 \otimes x_a)$를 이웃한 두 자리에 넣은 텐서를 펼친다. $a \ne b$인 항은 $a$와 $b$를 바꾼 항과 짝을 지으면 어떻게 되는가?
:::

:::hint
(8)에서 일차독립이라는 것을 $\bigwedge^2 V$ 안에서 따질 필요는 없다. $V$의 기저 $b_1, \dots, b_n$으로 만든 $b_i \wedge b_j$($i < j$)는 어디로 가는가?
:::

:::proof
$x \in M^k$이고 $\sigma \in S_{\{1, \dots, k\}}$이면 열 $(x_{\sigma(1)}, \dots, x_{\sigma(k)})$는 함수로서 $x \circ \sigma$이다. $p \ne q$일 때 $\gamma$의 $p$번째와 $q$번째가 아닌 자리의 원소를 고정하고, $p$번째 자리에 $u$, $q$번째 자리에 $v$를 넣은 값을 $\beta(u, v)$로 쓰면 $\beta : M \times M \to P$는 쌍선형사상이다. 모든 $u \in M$에서 $\beta(u, u) = 0$이면
$$
\begin{aligned}
0 &= \beta(u + v, u + v) \\
&= \beta(u, u) + \beta(u, v) \\
&\quad + \beta(v, u) + \beta(v, v) \\
&= \beta(u, v) + \beta(v, u)
\end{aligned}
$$
이므로 $\beta(v, u) = -\beta(u, v)$이다. 이것을 (가)라 하자.

**(1)** (ii) $\gamma$가 교대 사상이면 $\beta(u, u) = 0$이므로 (가)이다.

(i) 교대 사상이면 이웃한 두 항이 같을 때 값이 $0$이다. 거꾸로 이웃한 두 항이 같을 때 값이 언제나 $0$이라 하자. (가)에 의해 이웃한 두 항을 맞바꾸면 값에 $-1$이 곱해진다. $p < q$이고 $x_p = x_q$이면 $\gamma(x) = 0$임을 $q - p$에 대한 귀납법으로 보인다. $q - p = 1$이면 가정이다. $q - p \ge 2$이면 $x$의 $q - 1$번째 항과 $q$번째 항을 맞바꾼 열 $x'$에서는 $x'_p = x_p = x_q = x'_{q-1}$이므로 귀납 가정에 의해 $\gamma(x') = 0$이고, $\gamma(x) = -\gamma(x') = 0$이다.

(iii) 모든 $x \in M^k$에서 $\gamma(x \circ \sigma) = \operatorname{sgn} \sigma \cdot \gamma(x)$인 $\sigma$ 전체를 $H$라 하자. (ii)에 의해 모든 호환은 $H$에 속한다. 호환은 [[cycle-permutation|순환치환]]의 것이고 부호는 $-1$이다([[sign-of-a-permutation|치환의 부호]]의 (4)). 항등치환도 $H$에 속한다. $\sigma, \tau \in H$이면
$$
\begin{aligned}
\gamma\bigl(x \circ (\sigma\tau)\bigr) &= \gamma\bigl((x \circ \sigma) \circ \tau\bigr) \\
&= \operatorname{sgn} \tau \cdot \gamma(x \circ \sigma) \\
&= \operatorname{sgn} \tau \cdot \operatorname{sgn} \sigma \cdot \gamma(x)
\end{aligned}
$$
이고 치환의 부호의 (1)에 의해 $\sigma\tau \in H$이다. [[product-of-transpositions|호환의 곱]]의 (2)에 의해 모든 치환은 호환의 열의 곱이므로 $H = S_{\{1, \dots, k\}}$이다.

(iv) $x_p$가 $j \ne p$인 $x_j$들의 일차결합 $\sum_{j \ne p} c_j x_j$이면, $\gamma(x)$는 $x$의 $p$번째 항을 $x_j$로 바꾼 열에서의 값에 $c_j$를 곱해 더한 것이다. 그런 열에서는 $p$번째 항과 $j$번째 항이 같으므로 값이 모두 $0$이다.

**(2)** (i) 이 함수는 $x$의 순수 텐서에 $\pi_k$를 쓴 것이므로 텐서 거듭제곱의 (1)에 의해 $k$자리 선형사상이고, $\pi_k$가 전사이므로 $x_1 \wedge \cdots \wedge x_k$ 꼴의 원소는 $\bigwedge^k M$을 생성한다. $E_k(M)$의 정의에 의해 이웃한 두 항이 같으면 값이 $0$이므로 (1)의 (i)에 의해 교대 사상이다.

(ii) 생성원에서의 값이 정해지므로 많아야 하나이다. 텐서 거듭제곱의 (1)이 주는 $\tilde{\gamma} : \mathsf{T}^k(M) \to P$는 $\gamma$가 교대 사상이므로 $E_k(M)$의 생성원을 $0$으로 보낸다. 따라서 $E_k(M) \subseteq \operatorname{Ker} \tilde{\gamma}$이고, $k \ge 2$이면 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (1)이 $\bar{\gamma}$를 준다. $k \le 1$이면 $\bar{\gamma} = \tilde{\gamma}$이다.

(iii) 교대 사상에 $R$-준동형을 합성한 것과 $r\gamma + \gamma'$은 텐서 거듭제곱의 (1)의 (iii)에 의해 $k$자리 선형사상이고, 두 항이 같으면 값이 $0$이다. $h$에 관한 말은 (i)의 교대 사상에 $h$를 합성한 것이다. 대응하는 준동형에 관한 등식은 양쪽이 $x_1 \wedge \cdots \wedge x_k$ 꼴의 원소에서 같다는 것에서 나온다.

**(3)** (i) 텐서 거듭제곱의 (3)의 (i)에 의해 $E$의 원소로 만든 순수 텐서 전체는 $\mathsf{T}^k(M)$을 생성하고, $\pi_k$는 전사이다. 가군의 텐서곱의 (1)의 (iii)을 쓴다.

(ii) (i)에 의해 $\{1, \dots, n\}$의 원소의 길이 $k$인 열 $f$에 대한 $x_{f(1)} \wedge \cdots \wedge x_{f(k)}$ 전체가 $\bigwedge^k M$을 생성한다. $f$가 단사가 아니면 두 항이 같으므로 이 원소는 $0$이다. $f$가 단사라 하고 그 치역을 $I$, $I$의 크기순 나열을 $u$라 하자($k \ge 1$). $u$와 $f$는 $\{1, \dots, k\}$에서 $I$로의 전단사이므로 $f = u \circ \sigma$인 $\sigma \in S_{\{1, \dots, k\}}$가 있고, (1)의 (iii)에 의해 이 원소는 $\operatorname{sgn} \sigma \cdot x_I$이다. $k = 0$이면 생성원은 $1 = x_\emptyset$ 하나이다. 따라서 $x_I$ 전체가 $\bigwedge^k M$을 생성한다. $\mathscr{P}_k(\{1, \dots, n\})$은 유한집합이고 $k > n$이면 공집합이므로([[number-of-subsets-of-given-size|원소의 개수를 정한 부분집합의 개수]]의 (1)) 나머지가 나온다. 순환 가군은 $n = 1$, 영가군은 $n = 0$인 경우이다.

**(4)** $x$를 $\varphi(x_1) \wedge \cdots \wedge \varphi(x_k)$로 보내는 함수는 $k$자리 선형사상이고, $x_p = x_q$이면 $\varphi(x_p) = \varphi(x_q)$이므로 교대 사상이다. (2)의 (ii)가 $\bigwedge^k \varphi$를 준다. $k \le 1$일 때와 (i)의 등식은 양쪽이 $x_1 \wedge \cdots \wedge x_k$ 꼴의 원소에서 같다는 것에서 나온다. 마지막 등식에서는 $k$개의 자리에서 $r$가 하나씩 나온다.

(ii) $x_i = x_{i+1}$이면 $\varphi(x_i) = \varphi(x_{i+1})$이므로 $\mathsf{T}^k(\varphi)$는 $E_k(M)$의 생성원을 $E_k(N)$의 생성원으로 보낸다. $\varphi$가 전사이고 $y \in N^k$, $y_i = y_{i+1}$이라 하자. [[finite-preimages-lemma|유한 개의 원상 고르기]]의 (3)의 (i)에 의해 모든 $j$에서 $\varphi(x_j) = y_j$인 $x \in M^k$가 있다. $x$의 $i + 1$번째 항을 $x_i$로 바꾸어도 이 등식들은 성립하므로 $E_k(N)$의 생성원은 모두 $E_k(M)$의 생성원의 상이다. 가군의 텐서곱의 (1)의 (iii)에 의해 $\mathsf{T}^k(\varphi)(E_k(M)) = E_k(N)$이다. $\bigwedge^k \varphi$의 상은 $\varphi(x_1) \wedge \cdots \wedge \varphi(x_k)$를, 따라서 모든 $y_1 \wedge \cdots \wedge y_k$를 품는 부분가군이므로 $\bigwedge^k N$ 전체이다.

**(5)** $k \le 1$이면 텐서 거듭제곱의 (5)의 $w_k$이다. $k \ge 2$라 하고 $M_S = S \otimes_R M$으로 쓰자. $1 \otimes (x_1 \wedge \cdots \wedge x_k)$ 꼴의 원소는 $S$-가군 $S \otimes_R \bigwedge^k_R M$을 생성하므로 진술의 준동형은 많아야 하나이다. $j_0 : E_k(M) \to \mathsf{T}^k_R(M)$이 포함 함수이면 $E_k(M) \to \mathsf{T}^k_R(M) \to \bigwedge^k_R M \to 0$은 [[exact-sequence-of-modules|완전열]]이므로, 스칼라의 확대의 (2)의 (iii)에 의해 $i_S \otimes \pi_k$는 전사이고 그 핵은 $i_S \otimes j_0$의 상, 곧 $E_k(M)$의 생성원 $g$에 대한 $1 \otimes g$ 전체가 생성한 $S$-부분가군이다.

동형사상 $w_k$는 $1 \otimes g$를, 모든 항이 $1 \otimes x_j$ 꼴이고 이웃한 두 항이 같은 열의 순수 텐서로 보낸다. 이런 순수 텐서 전체가 생성한 $\mathsf{T}^k_S(M_S)$의 $S$-부분가군을 $L_0$이라 하면 $L_0 \subseteq E_k(M_S)$이다. $L_0 = E_k(M_S)$임을 보인다. $i$를 고정하고, $i$번째와 $i + 1$번째가 아닌 자리에 $1 \otimes x$ 꼴의 원소를 고정하자. $i$번째 자리에 $u$, $i + 1$번째 자리에 $v$를 넣은 순수 텐서의 $\mathsf{T}^k_S(M_S)/L_0$에서의 류를 $\beta(u, v)$라 하면, $\beta$는 $S$-쌍선형사상이고 모든 $x \in M$에서 $\beta(1 \otimes x, 1 \otimes x) = 0$이다. $1 \otimes x + 1 \otimes x' = 1 \otimes (x + x')$이므로 (가)와 같은 계산으로 $\beta(1 \otimes x, 1 \otimes x') + \beta(1 \otimes x', 1 \otimes x) = 0$이다. $u \in M_S$는 $s_a \in S$, $z_a \in M$으로 $\sum_{a=1}^{m} s_a(1 \otimes z_a)$로 쓰이므로
$$
\begin{aligned}
\beta(u, u) &= \sum_{a=1}^{m} s_a^2\, \beta(1 \otimes z_a, 1 \otimes z_a) \\
&\quad + \sum_{a < b} s_a s_b \bigl( \beta(1 \otimes z_a, 1 \otimes z_b) \\
&\qquad\qquad + \beta(1 \otimes z_b, 1 \otimes z_a) \bigr) \\
&= 0
\end{aligned}
$$
이다. $u$를 고정하면 $\beta(u, u)$는 나머지 $k - 2$개의 자리마다 $S$-준동형인 함수이고, 그 자리의 원소가 모두 $1 \otimes x$ 꼴이면 $0$이다. 그런 원소가 $M_S$를 생성하므로 나머지 자리에 어떤 원소를 넣어도 $0$이다. 따라서 $i$번째 항과 $i + 1$번째 항이 같은 열의 순수 텐서는 모두 $L_0$에 속하고, $L_0 = E_k(M_S)$이다.

그러므로 $w_k$는 $i_S \otimes \pi_k$의 핵을 $E_k(M_S)$ 위로 옮긴다. 제1 동형 정리의 (3)에 의해 $S \otimes_R \bigwedge^k_R M$은 $S \otimes_R \mathsf{T}^k_R(M)$을 이 핵으로 나눈 것과 동형이므로, 같은 정리의 (4)의 (ii)에 의해 $w_k$는 $1 \otimes (x_1 \wedge \cdots \wedge x_k)$를 $(1 \otimes x_1) \wedge \cdots \wedge (1 \otimes x_k)$로 보내는 동형사상을 준다.

**(6)** (i)은 (1)의 (ii)이다. (ii) $\gamma$가 반대칭이고 $p \ne q$, $x_p = x_q$이면 두 항을 맞바꾸어도 열이 같으므로 $\gamma(x) = -\gamma(x)$, 곧 $2\gamma(x) = 0$이고 가정에 의해 $\gamma(x) = 0$이다. $2$가 가역원이면 $2y = 0$에서 $y = 2^{-1}(2y) = 0$이다. (iii) $\gamma$는 $2$자리 선형사상이고 $\gamma(y, x) = xy$이다. $\mathbb{Z}_2$에서 $-1 = 1$이므로 $\gamma(y, x) = -\gamma(x, y)$이지만 $\gamma(1, 1) = 1 \ne 0$이다.

**(7)** [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)의 (ii)에 의해 $\mathbb{R}$-가군은 벡터공간이고, $\mathbb{R}$-준동형은 [[linear-map|선형사상]]이다. $k \ge 1$이면 $k$-교대형식의 두 조건은 $\mathbb{R}$로 가는 $k$자리 선형사상이라는 것과 교대 사상의 조건이므로, $\operatorname{Alt}^k(\mathbb{R}^n)$은 교대 사상 $(\mathbb{R}^n)^k \to \mathbb{R}$ 전체의 집합이다. (2)의 (ii)와 (iii)에 의해 진술의 함수는 전단사이고, 두 쪽의 덧셈과 스칼라배는 값마다의 것이므로 $\mathbb{R}$-준동형이다. $k = 0$이면 $\bigwedge^0_{\mathbb{R}} \mathbb{R}^n = \mathbb{R}$에서 $\mathbb{R}$로의 준동형은 $1$에서의 값으로 하나로 정해지고 그 값은 어떤 실수여도 된다.

**(8)** $(v, w)$를 $v \otimes w - w \otimes v$로 보내는 함수는 $2$자리 선형사상이고 $v = w$이면 값이 $0$이므로 교대 사상이다. (2)의 (ii)가 진술의 준동형 $\theta$를 정확히 하나 준다. $b_1, \dots, b_n$이 $V$의 [[independence-and-basis-of-modules|기저]]라 하자. (3)의 (ii)에 의해 $\bigwedge^2_{\mathbb{C}} V$의 원소는 $i < j$인 $b_i \wedge b_j$들의 일차결합이고, $\theta$는 이것을 $b_i \otimes b_j - b_j \otimes b_i$로 보낸다. 대칭 텐서와 교대 텐서의 (4)의 (ii)에 의해 $i < j$인 $b_i \otimes b_j - b_j \otimes b_i$ 전체는 $\wedge^2 V$의 기저이다. 따라서 $\theta$의 상은 $\wedge^2 V$이고, $\theta\bigl(\sum_{i < j} a_{ij}\, b_i \wedge b_j\bigr) = 0$이면 모든 $a_{ij} = 0$이므로 $\theta$는 단사이다. $n \le 1$이면 두 공간이 모두 $\{0\}$이다.
:::

## 예시와 반례

:::example[생성원이 둘일 때의 계산]
$x_1, x_2$가 $M$을 생성하고 $a, b, c, d \in R$이면
$$
\begin{aligned}
&(ax_1 + bx_2) \wedge (cx_1 + dx_2) \\
&\quad = ac\, x_1 \wedge x_1 + ad\, x_1 \wedge x_2 \\
&\qquad + bc\, x_2 \wedge x_1 + bd\, x_2 \wedge x_2 \\
&\quad = (ad - bc)\, x_1 \wedge x_2
\end{aligned}
$$
입니다. $2 \times 2$ 행렬식이 저절로 나옵니다. $M = R^2$이고 $x_1, x_2$가 표준기저이면 $x_1 \wedge x_2 \ne 0$입니다. $\bigl((a, b), (c, d)\bigr)$를 $ad - bc$로 보내는 함수가 교대 사상이고, 이것이 주는 준동형 $\bigwedge^2(R^2) \to R$가 $x_1 \wedge x_2$를 $1$로 보내기 때문입니다.
:::

:::example[순환 가군이 아니지만 외거듭제곱이 0인 가군]
$\mathbb{Z}$-가군 $\mathbb{Q}$에서 $k \ge 2$이면 $\bigwedge^k \mathbb{Q} = 0$입니다. $x, y \in \mathbb{Q}$이면 공통분모 $m \ge 1$로 $x = az$, $y = bz$($z = \frac{1}{m}$, $a, b \in \mathbb{Z}$)로 쓸 수 있고
$$
x \wedge y = ab\,(z \wedge z) = 0
$$
이기 때문입니다. $k > 2$일 때에도 처음 두 항에 같은 계산을 하면 됩니다. $\mathbb{Q}$는 유한생성이 아니므로 (3)의 (ii)를 바로 쓸 수는 없습니다.
:::

:::counterexample[단사인 준동형의 외거듭제곱]
$\varphi : \mathbb{Z}_2 \oplus \mathbb{Z}_2 \to \mathbb{Z}_4 \oplus \mathbb{Z}_4$가 $([a], [b])$를 $([2a], [2b])$로 보내는 $\mathbb{Z}$-준동형이면 $\varphi$는 단사입니다. $x = ([1], [0])$, $y = ([0], [1])$로 두고 $\mathbb{Z}_4 \oplus \mathbb{Z}_4$의 같은 꼴의 원소를 $x'$, $y'$이라 하면
$$
\begin{aligned}
\textstyle\bigwedge^2 \varphi\,(x \wedge y) &= 2x' \wedge 2y' \\
&= 4x' \wedge y' = 0
\end{aligned}
$$
입니다. 그런데 $\bigl(([a], [b]), ([c], [d])\bigr)$를 $[ad - bc]$로 보내는 교대 사상 $(\mathbb{Z}_2 \oplus \mathbb{Z}_2)^2 \to \mathbb{Z}_2$가 $x \wedge y$를 $[1]$로 보내므로 $x \wedge y \ne 0$입니다. 따라서 $\bigwedge^2 \varphi$는 단사가 아닙니다. 전사는 (4)의 (ii)에 의해 보존됩니다.
:::

:::counterexample[$x \otimes y + y \otimes x$만으로 나눈 몫]
$R = M = \mathbb{Z}_2$이면 $\bigwedge^2 M = 0$입니다. 그러나 $\mathsf{T}^2(M)$에서 $x \otimes y + y \otimes x$ 꼴의 원소는 모두 $2xy(1 \otimes 1) = 0$이므로, 이 원소들이 생성한 부분가군으로 나누면 $\mathsf{T}^2(M) \cong \mathbb{Z}_2$가 그대로 남습니다. 이 몫은 반대칭인 $2$자리 선형사상에 대한 보편 성질을 갖는 가군이고, 외거듭제곱과 다릅니다.
:::

## 확인 질문

:::check[$x, y, z \in M$일 때 $z \wedge x \wedge y$와 $y \wedge x \wedge z$를 $x \wedge y \wedge z$로 나타내면?]
$z \wedge x \wedge y$는 이웃한 자리를 두 번 맞바꾸어 $x \wedge y \wedge z$가 되므로 둘은 같습니다. 길이 $3$인 순환치환의 부호가 $1$이라는 것과 맞습니다. $y \wedge x \wedge z$는 한 번 맞바꾸면 되므로 $-(x \wedge y \wedge z)$입니다.
:::

:::check[$(x + y) \wedge (y + z) \wedge (z + x)$를 펼치면?]
세 괄호에서 하나씩 고른 항 가운데 세 원소가 모두 다른 것만 남습니다. $x, y, z$를 차례로 고른 $x \wedge y \wedge z$와 $y, z, x$를 고른 $y \wedge z \wedge x = x \wedge y \wedge z$입니다. 따라서 $2(x \wedge y \wedge z)$입니다. $R = \mathbb{Z}_2$이면 $0$인데, 이때 $(x + y) + (y + z) = z + x$이므로 (1)의 (iv)에서도 같은 결론이 나옵니다.
:::

:::check[$M$이 영가군이면 모든 $k$에서 $\bigwedge^k M$이 영가군인가?]
$k \ge 1$이면 그렇지만 $\bigwedge^0 M = R$이고 $R$에서 $1 \ne 0$이므로 $k = 0$에서는 아닙니다. (3)의 (ii)로 보면 $\{1, \dots, n\} = \emptyset$의 부분집합 가운데 원소가 $0$개인 것은 $\emptyset$ 하나이고 $x_\emptyset = 1$입니다.
:::
