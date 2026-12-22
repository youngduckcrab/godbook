---
title: 연속함수가 유도하는 준동형
title_en: The Homomorphism Induced by a Continuous Map
aliases: [실현 사이의 연속함수의 유도 준동형, 연속함수가 호몰로지에 유도하는 준동형, homomorphism induced by a continuous map on simplicial homology]
kind: definition
proof: full
field: algebraic-topology
msc: ["55N05", "55U10"]
level: undergrad
summary: 두 단체 복합체의 실현 사이의 연속함수에 호몰로지 가군의 준동형을 하나 대응시킨다. 모든 단체 근사에서 한 등식을 만족하는 준동형이 정확히 하나 있다는 것을 증명하고 그것을 정의로 삼으므로, 정의가 단체 근사와 세분의 횟수를 고르지 않는다. 단체 근사 하나로 계산하는 식과 단체 사상, 세분, 상수함수에서의 값, 축약 호몰로지의 꼴을 함께 얻는다.
requires: [subset, function, function-composition, injective-surjective-bijective, inverse-function, continuous-map, homeomorphism, module, module-homomorphism, submodule, free-module-on-a-finite-set, abstract-simplicial-complex, simplicial-complex-examples, simplicial-map, chain-group, cycles-and-boundaries, simplicial-homology, augmentation-and-reduced-homology, chain-map-and-induced-map, chain-map-of-a-simplicial-map, functoriality-of-simplicial-homology, contiguous-simplicial-maps, homology-of-simplex-and-its-boundary, geometric-realization, realization-of-a-simplicial-map, iterated-barycentric-subdivision, last-vertex-map, subdivision-preserves-homology, subdivision-chain-map-examples, simplicial-approximation, simplicial-approximations-are-contiguous, simplicial-approximation-theorem, simplicial-approximation-examples]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance, Definition 4.1.26, p. 65 (postol.txt:3305–3309); Theorem 4.1.21, p. 65 (postol.txt:3302–3303); Theorem 4.1.22, p. 65 (postol.txt:3311–3312); 4.1.7 Application: Maps of Spheres and Fixed Point Theorems, and Euler Number, Definition 4.1.31 과 그 뒤 문단, p. 68 (postol.txt:3439–3445)"
    checked: original
    note: "출처는 h 가 단체 근사 f : K′ → L 을 갖는 세분 K′ 을 고르고('Choose a subdivision') h 가 유도하는 준동형을 h∗ = f∗λ∗ 로 정의한다. λ 는 세분을 나타내는 사슬 사상이다. 이것이 고른 것에 따라 달라지지 않는다는 증명은 적지 않고, 좋은 성질을 갖는다는 것은 Munkres 의 책에 맡긴다. (1)은 그 증명이고, 정의는 모든 단체 근사에서 한 등식을 만족하는 하나뿐인 준동형으로 적었다. (2)의 둘째 식이 출처의 식이다. (3)의 항등함수 부분은 Theorem 4.1.22 의 첫 문장이다. 출처는 같은 정리에서 축약 호몰로지에서도 같다고 적는다. p. 68 은 n ≥ 1 에서 S^n 의 자기 사상이 H_n(S^n) 에 d 배를 유도할 때 d 를 그 사상의 degree 라 하고, 상수함수의 degree 가 0 이라고 적는다. 예시 '둘레를 두 바퀴 도는 함수'의 2배와 (5)의 (i)이 이것과 관계있다."
  - ref: ivanov-alexander-sperner
    loc: "6. Homology groups and their topological invariance 절, The isomorphism of homology groups induced by a homeomorphism 소제목의 첫 Lemma 와 증명, p. 28 (ivanov.txt:1292–1299); 마지막 Theorem 과 증명, Remarks, p. 29 (ivanov.txt:1317–1343)"
    checked: original
    note: "출처는 원소가 2개인 체를 계수로 하고 f 가 위상동형사상일 때 φ∗∗ ∘ s 가 f 에만 따른다는 것을 증명한다. φ 는 f 의 단체 근사이고 s 는 세분이 주는 준동형이다. Lemma 의 증명은 거꾸로 가는 함수의 단체 근사 ϑ 를 쓰므로 f 의 역함수가 있어야 한다. Remarks 는 f 가 연속함수일 뿐이어도 같은 구성을 할 수 있지만 증명이 'more technical' 이고 다른 생각을 쓴다고만 적는다. (1)의 증명은 두 단체 근사가 인접한다는 것을 쓰므로 역함수가 필요 없다. 세분의 횟수를 늘릴 때 φ 에 항등함수의 단체 근사 λ 를 합성하는 단계는 출처의 Theorem 의 증명에도 있다. 그 증명은 λ∗∗ ∘ s′ = id 를 쓴다. 이것은 세분이 주는 준동형과 항등함수의 단체 근사가 주는 준동형에 관한 식이고 (4)와 관계있다."
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "4절 Review of Simplicial Approximation, Theorem 4.8, p. 7–8; Example 4.6, p. 7; Example 4.9, p. 8"
    checked: original
    note: "출처 Theorem 4.8 은 한 연속함수의 단체 근사들이 서로 인접한다는 것이고, (1)의 증명의 핵심이다. 출처의 4절은 호몰로지를 다루지 않는다. 예시 '둘레를 두 바퀴 도는 함수'는 Example 4.6 의 원을 d 번 감는 함수에서 d = 2 인 경우와 같은 복합체의 함수이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$, 차원은 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 단체 사상은 [[simplicial-map|단체 사상]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-준동형, 영 준동형, 동형사상은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, $e_{\{v\}}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이다. 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것, $p$-순환과 $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것, 첨가 사상 $\varepsilon^K$와 축약 호몰로지 $\tilde{H}_p(K; R)$는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다. 단체 사상 $f$의 $f_\#$와 $H_p(f_\#)$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것이고, 유도 사상 $H_p(\lambda^{K,N})$은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이다. 실현 $X_K$와 운반 단체 $\operatorname{car}_K(x)$는 [[geometric-realization|기하적 실현]]의 것, 단체 사상의 실현 $X_f$는 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 것, $\operatorname{Sd}^N K$와 $\beta_K^N$은 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 것, $\ell_K^N$은 [[last-vertex-map|마지막 꼭짓점 사상]]의 것, 세분 사슬 사상 $\lambda^{K,N}$은 [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]의 것, 단체 근사는 [[simplicial-approximation|단체 근사]]의 것이다. 항등함수는 [[inverse-function|역관계와 역함수]]의 것이다. 아래에서 $K$, $L$은 단체 복합체이고($K = \emptyset$이나 $L = \emptyset$이어도 된다), $\varphi : X_K \to X_L$은 [[continuous-map|연속함수]]이며, $p$는 정수이다.

**유도하는 준동형.** 아래 (1)에 의해, 다음 조건을 만족하는 $R$-준동형 $T : H_p(K; R) \to H_p(L; R)$가 정확히 하나 있다.

- $N$이 $0$ 이상인 정수이고 $g$가 $\varphi$의 $N$번 세분한 단체 근사이면 언제나
  $$
  T \circ H_p((\ell_K^N)_\#) = H_p(g_\#)
  $$
  이다.

이 하나뿐인 $T$를 $\varphi : X_K \to X_L$이 $p$번째 호몰로지에 **유도하는 준동형**(induced homomorphism)이라 하고
$$
\begin{aligned}
H_p^{K,L}(\varphi) : {}&H_p(K; R) \\
&\to H_p(L; R)
\end{aligned}
$$
로 쓴다. 조건은 $\varphi$의 모든 단체 근사에 대한 것이므로, 이 정의는 $N$이나 $g$를 고르지 않는다. $R$는 기호에 적지 않는다. $K$와 $L$을 적는 것은, 서로 다른 두 복합체의 실현이 같은 공간일 수 있어서 함수 $\varphi$만으로는 어느 가군 사이의 준동형인지 정해지지 않기 때문이다.

다음이 성립한다.

1. (하나뿐이다) 위의 조건을 만족하는 $R$-준동형 $T : H_p(K; R) \to H_p(L; R)$는 정확히 하나 있다.
2. (단체 근사 하나로 계산하기) $g$가 $\varphi$의 $N$번 세분한 단체 근사이면
   $$
   \begin{aligned}
   &H_p^{K,L}(\varphi) \\
   &\quad = H_p(g_\#) \circ H_p((\ell_K^N)_\#)^{-1} \\
   &\quad = H_p(g_\# \circ \lambda^{K,N})
   \end{aligned}
   $$
   이다. 곧 $K$의 $p$-순환 $z$에서
   $$
   \begin{aligned}
   &H_p^{K,L}(\varphi)\bigl(z + B_p(K; R)\bigr) \\
   &\quad = (g_\#)_p\bigl(\lambda^{K,N}_p(z)\bigr) \\
   &\qquad + B_p(L; R)
   \end{aligned}
   $$
   이다. 특히 $\varphi$의 단체 근사 가운데 어느 하나에서 정의의 등식을 만족하는 함수 $T : H_p(K; R) \to H_p(L; R)$는 $H_p^{K,L}(\varphi)$이다.
3. (단체 사상)
   - (i) $f : K \to L$이 단체 사상이면 $H_p^{K,L}(X_f) = H_p(f_\#)$이다.
   - (ii) $X_K$의 항등함수를 $\varphi$로 두면 $H_p^{K,K}(\varphi)$는 $H_p(K; R)$의 항등함수이다.
   - (iii) $N \ge 0$이고 $f : \operatorname{Sd}^N K \to L$이 단체 사상이면
     $$
     \begin{aligned}
     &H_p^{K,L}\bigl(X_f \circ (\beta_K^N)^{-1}\bigr) \\
     &\quad = H_p(f_\# \circ \lambda^{K,N})
     \end{aligned}
     $$
     이다.
4. (세분) $N \ge 0$이고 $J = \operatorname{Sd}^N K$이면 $\beta_K^N : X_J \to X_K$와 그 역함수에서
   $$
   \begin{aligned}
   H_p^{J,K}(\beta_K^N) &= H_p((\ell_K^N)_\#), \\
   H_p^{K,J}\bigl((\beta_K^N)^{-1}\bigr) &= H_p(\lambda^{K,N})
   \end{aligned}
   $$
   이고, 이 둘은 서로 역인 동형사상이다.
5. (상수함수) $K \ne \emptyset$이고 $x_0 \in X_L$이며 $\varphi$의 모든 값이 $x_0$이라 하자.
   - (i) $p \ne 0$이면 $H_p^{K,L}(\varphi)$는 영 준동형이다.
   - (ii) $v \in \operatorname{car}_L(x_0)$이면 모든 $c \in C_0(K; R)$에서
     $$
     \begin{aligned}
     &H_0^{K,L}(\varphi)\bigl(c + B_0(K; R)\bigr) \\
     &\quad = \varepsilon^K(c)\, e_{\{v\}} + B_0(L; R)
     \end{aligned}
     $$
     이다.
6. (축약 호몰로지)
   - (i) $c \in C_0(K; R)$, $c' \in C_0(L; R)$이고 $H_0^{K,L}(\varphi)(c + B_0(K; R)) = c' + B_0(L; R)$이면 $\varepsilon^L(c') = \varepsilon^K(c)$이다.
   - (ii) $K \ne \emptyset$이면 $L \ne \emptyset$이고, 모든 $x \in \tilde{H}_p(K; R)$에서 $H_p^{K,L}(\varphi)(x) \in \tilde{H}_p(L; R)$이다. 이때 $H_p^{K,L}(\varphi)$를 $\tilde{H}_p(K; R)$로 제한하고 공역을 $\tilde{H}_p(L; R)$로 둔 $R$-준동형을
     $$
     \begin{aligned}
     \tilde{H}_p^{K,L}(\varphi) : {}&\tilde{H}_p(K; R) \\
     &\to \tilde{H}_p(L; R)
     \end{aligned}
     $$
     로 쓴다. $p \ne 0$이면 $\tilde{H}_p^{K,L}(\varphi) = H_p^{K,L}(\varphi)$이다. $K = \emptyset$이면 이것을 두지 않는다.
   - (iii) $K \ne \emptyset$이고 $\varphi$가 상수함수이면 모든 정수 $p$에서 $\tilde{H}_p^{K,L}(\varphi)$는 영 준동형이다.
7. (영 준동형인 경우) $K^{(p)} = \emptyset$이거나 $L^{(p)} = \emptyset$이면 $H_p^{K,L}(\varphi)$는 영 준동형이다. 예컨대 $p < 0$이거나 $K = \emptyset$이거나 $p$가 $K$의 차원보다 크면 그렇다.
:::

:::english
Let $K$, $L$ be simplicial complexes ($K = \emptyset$ or $L = \emptyset$ is allowed), $\varphi : X_K \to X_L$ a continuous map, $p$ an integer, and $R$ a commutative ring with identity.

**Induced homomorphism.** By (1) below there is exactly one $R$-homomorphism $T : H_p(K; R) \to H_p(L; R)$ such that
$$
T \circ H_p((\ell_K^N)_\#) = H_p(g_\#)
$$
whenever $N \ge 0$ is an integer and $g$ is a simplicial approximation of $\varphi$ after $N$ subdivisions. This unique $T$ is called the homomorphism **induced** by $\varphi : X_K \to X_L$ on the $p$-th homology and is written $H_p^{K,L}(\varphi) : H_p(K; R) \to H_p(L; R)$. The condition concerns all simplicial approximations of $\varphi$, so the definition chooses neither $N$ nor $g$. The ring $R$ is not shown in the notation. The complexes $K$ and $L$ are shown because two different complexes may have the same space as their realizations, so that the function $\varphi$ alone does not determine the modules.

1. (Uniqueness and existence) There is exactly one $R$-homomorphism $T : H_p(K; R) \to H_p(L; R)$ satisfying the condition above.
2. (Computation from one approximation) If $g$ is a simplicial approximation of $\varphi$ after $N$ subdivisions, then
   $$
   \begin{aligned}
   &H_p^{K,L}(\varphi) \\
   &\quad = H_p(g_\#) \circ H_p((\ell_K^N)_\#)^{-1} \\
   &\quad = H_p(g_\# \circ \lambda^{K,N}),
   \end{aligned}
   $$
   that is, for every $p$-cycle $z$ of $K$,
   $$
   \begin{aligned}
   &H_p^{K,L}(\varphi)\bigl(z + B_p(K; R)\bigr) \\
   &\quad = (g_\#)_p\bigl(\lambda^{K,N}_p(z)\bigr) \\
   &\qquad + B_p(L; R).
   \end{aligned}
   $$
   In particular, a function $T : H_p(K; R) \to H_p(L; R)$ satisfying the equation of the definition for some one simplicial approximation of $\varphi$ is $H_p^{K,L}(\varphi)$.
3. (Simplicial maps) (i) If $f : K \to L$ is a simplicial map, then $H_p^{K,L}(X_f) = H_p(f_\#)$. (ii) If $\varphi$ is the identity of $X_K$, then $H_p^{K,K}(\varphi)$ is the identity of $H_p(K; R)$. (iii) If $N \ge 0$ and $f : \operatorname{Sd}^N K \to L$ is a simplicial map, then
   $$
   \begin{aligned}
   &H_p^{K,L}\bigl(X_f \circ (\beta_K^N)^{-1}\bigr) \\
   &\quad = H_p(f_\# \circ \lambda^{K,N}).
   \end{aligned}
   $$
4. (Subdivision) Let $N \ge 0$ and $J = \operatorname{Sd}^N K$. For $\beta_K^N : X_J \to X_K$ and its inverse,
   $$
   \begin{aligned}
   H_p^{J,K}(\beta_K^N) &= H_p((\ell_K^N)_\#), \\
   H_p^{K,J}\bigl((\beta_K^N)^{-1}\bigr) &= H_p(\lambda^{K,N}),
   \end{aligned}
   $$
   and these two are mutually inverse isomorphisms.
5. (Constant maps) Let $K \ne \emptyset$, $x_0 \in X_L$, and let every value of $\varphi$ be $x_0$. (i) If $p \ne 0$, then $H_p^{K,L}(\varphi)$ is the zero homomorphism. (ii) If $v \in \operatorname{car}_L(x_0)$, then for every $c \in C_0(K; R)$
   $$
   \begin{aligned}
   &H_0^{K,L}(\varphi)\bigl(c + B_0(K; R)\bigr) \\
   &\quad = \varepsilon^K(c)\, e_{\{v\}} + B_0(L; R).
   \end{aligned}
   $$
6. (Reduced homology) (i) If $c \in C_0(K; R)$, $c' \in C_0(L; R)$ and $H_0^{K,L}(\varphi)(c + B_0(K; R)) = c' + B_0(L; R)$, then $\varepsilon^L(c') = \varepsilon^K(c)$. (ii) If $K \ne \emptyset$, then $L \ne \emptyset$ and $H_p^{K,L}(\varphi)(x) \in \tilde{H}_p(L; R)$ for all $x \in \tilde{H}_p(K; R)$. The restriction of $H_p^{K,L}(\varphi)$ to $\tilde{H}_p(K; R)$ with codomain $\tilde{H}_p(L; R)$ is written $\tilde{H}_p^{K,L}(\varphi) : \tilde{H}_p(K; R) \to \tilde{H}_p(L; R)$. If $p \ne 0$, then $\tilde{H}_p^{K,L}(\varphi) = H_p^{K,L}(\varphi)$. It is not defined for $K = \emptyset$. (iii) If $K \ne \emptyset$ and $\varphi$ is constant, then $\tilde{H}_p^{K,L}(\varphi)$ is the zero homomorphism for every integer $p$.
7. (Zero cases) If $K^{(p)} = \emptyset$ or $L^{(p)} = \emptyset$, then $H_p^{K,L}(\varphi)$ is the zero homomorphism; for example if $p < 0$, or $K = \emptyset$, or $p$ is larger than the dimension of $K$.
:::

## 직관

단체 사상은 단체를 단체로 보내므로 사슬의 계산으로 호몰로지의 준동형을 줍니다. 연속함수는 단체를 구부리고 늘일 수 있어서 이 계산을 바로 할 수 없습니다. 그래서 $K$를 세분한 다음 연속함수를 단체 근사 $g$로 바꿉니다. 세분은 호몰로지를 바꾸지 않으므로, $K$의 순환을 잘게 나누어($\lambda^{K,N}$) $g$로 보내면 $L$의 순환이 나옵니다.

이 길에는 정해야 할 것이 둘 있습니다. 세분의 횟수 $N$과 단체 근사 $g$입니다. 그래서 "하나를 골라 계산한 값"을 정의로 삼지 않고, 가능한 모든 $N$과 $g$에서 맞는 등식을 만족하는 준동형을 찾습니다. 그런 준동형은 많아야 하나입니다. (1)이 말하는 것은 그런 것이 실제로 있다는 것이고, 그 까닭은 한 연속함수의 두 단체 근사가 인접하기 때문입니다. 그 뒤에는 계산할 때 편한 단체 근사 하나를 써도 됩니다((2)).

$0$번째 호몰로지에서는 상수함수도 영 준동형을 주지 않을 수 있습니다. 상수함수는 모든 점을 한 점에 모으지만 계수의 합은 그대로 남기기 때문입니다((5)). 계수의 합이 $0$인 류만 모은 축약 호몰로지에서는 상수함수가 늘 영 준동형을 줍니다((6)).

## 증명

:::idea
단체 근사 $(N, g)$ 하나마다 등식을 만족하는 준동형은 $H_p(g_\#) \circ H_p((\ell_K^N)_\#)^{-1}$ 하나뿐이다. 두 단체 근사가 같은 준동형을 준다는 것만 보이면 된다. 횟수가 적은 쪽에 마지막 꼭짓점 사상을 합성해 횟수를 맞추면 두 단체 근사는 인접하고, 인접한 단체 사상은 호몰로지에서 같은 사상을 유도한다. 나머지는 편한 단체 근사를 (2)에 넣는 계산이다.
:::

:::hint
$H_p((\ell_K^N)_\#)$는 동형사상입니다. 등식 $T \circ H_p((\ell_K^N)_\#) = H_p(g_\#)$에서 $T$를 풀어 보십시오.
:::

:::hint
$g$가 $N$번, $g'$이 $N + M$번 세분한 단체 근사이면 $g \circ \ell_{\operatorname{Sd}^N K}^M$과 $g'$은 어떤 관계입니까? $\ell_K^{M+N}$은 $\ell_K^N$과 무엇의 합성입니까?
:::

:::hint
상수함수의 단체 근사로는 모든 값이 같은 꼭짓점인 함수를 쓸 수 있습니다. 이때 $N = 0$으로 충분합니다.
:::

:::proof
정수 $N \ge 0$마다
$$
\begin{aligned}
A_N = {}&H_p((\ell_K^N)_\#) : \\
&H_p(\operatorname{Sd}^N K; R) \to H_p(K; R)
\end{aligned}
$$
로 쓴다. [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]의 (4)의 (iv)에 의해 $A_N$은 동형사상이고 $A_N^{-1} = H_p(\lambda^{K,N})$이다. $g$가 $\varphi$의 $N$번 세분한 단체 근사이면 $g$는 [[simplicial-approximation|단체 근사]]의 (1)에 의해 $\operatorname{Sd}^N K$에서 $L$로의 단체 사상이므로 $H_p(g_\#)$가 정해진다. 이때
$$
T_{N,g} = H_p(g_\#) \circ A_N^{-1}
$$
로 둔다. [[module-homomorphism|가군 준동형과 동형사상]]의 (3)과 (4)의 (i)에 의해 $T_{N,g}$는 $R$-준동형이다. $A_N$이 전단사이므로, 함수 $T : H_p(K; R) \to H_p(L; R)$가 $T \circ A_N = H_p(g_\#)$를 만족하는 것은 정확히 $T = T_{N,g}$일 때이다. 이 사실을 (가)라 하자.

**(1)의 증명.** *첫째, 두 단체 근사는 같은 준동형을 준다.* $g$가 $\varphi$의 $N$번, $g'$이 $\varphi$의 $N'$번 세분한 단체 근사라 하자. $N \le N'$이라 해도 된다. $M = N' - N$으로 두면 $M \ge 0$이고 $g'$은 $M + N$번 세분한 단체 근사이다. $J = \operatorname{Sd}^N K$라 하면 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 (1)의 (i)에 의해 $\operatorname{Sd}^M J = \operatorname{Sd}^{N'} K$이다. [[simplicial-approximations-are-contiguous|두 단체 근사는 인접한다]]의 (3)에 의해 두 단체 사상
$$
g \circ \ell_J^M,\ g' : \operatorname{Sd}^{N'} K \to L
$$
은 인접한다. [[contiguous-simplicial-maps|인접한 단체 사상]]의 (3)과 [[functoriality-of-simplicial-homology|함자성과 동형 불변성]]의 (2)에 의해
$$
\begin{aligned}
H_p(g'_\#) &= H_p((g \circ \ell_J^M)_\#) \\
&= H_p(g_\#) \circ H_p((\ell_J^M)_\#)
\end{aligned}
$$
이다. 또 [[last-vertex-map|마지막 꼭짓점 사상]]의 (4)의 (ii)에 의해 $\ell_K^{N'} = \ell_K^N \circ \ell_J^M$이므로 함자성과 동형 불변성의 (2)에 의해
$$
A_{N'} = A_N \circ H_p((\ell_J^M)_\#)
$$
이다. 따라서
$$
\begin{aligned}
&T_{N,g} \circ A_{N'} \\
&\quad = H_p(g_\#) \circ A_N^{-1} \circ A_N \\
&\qquad \circ H_p((\ell_J^M)_\#) \\
&\quad = H_p(g_\#) \circ H_p((\ell_J^M)_\#) \\
&\quad = H_p(g'_\#)
\end{aligned}
$$
이고, (가)를 $(N', g')$에 쓰면 $T_{N,g} = T_{N',g'}$이다.

*둘째, 있다.* [[simplicial-approximation-theorem|단체 근사 정리]]의 (2)에 의해 $\varphi$의 단체 근사가 있다. 그 하나를 $(N, g)$라 하고 $T = T_{N,g}$로 둔다. $(N', g')$이 $\varphi$의 아무 단체 근사이면 첫째 단계에 의해 $T = T_{N',g'}$이고, (가)에 의해 $T \circ A_{N'} = H_p(g'_\#)$이다. 곧 $T$는 모든 단체 근사에서 등식을 만족한다.

*셋째, 하나뿐이다.* $T'$도 조건을 만족하면, 특히 둘째 단계의 $(N, g)$에서 $T' \circ A_N = H_p(g_\#)$이므로 (가)에 의해 $T' = T_{N,g} = T$이다.

**(2)의 증명.** $H_p^{K,L}(\varphi)$는 $(N, g)$에서 등식을 만족하므로 (가)에 의해 $T_{N,g}$와 같다. $A_N^{-1} = H_p(\lambda^{K,N})$이므로 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (3)에 의해 $T_{N,g} = H_p(g_\# \circ \lambda^{K,N})$이고, 순환에서의 값은 같은 항목의 (2)이다. 마지막 문장은 (가)이다.

**(3)의 증명.** (iii) 단체 근사의 (3)에 의해 $X_f \circ (\beta_K^N)^{-1}$은 연속이고 $f$는 그 $N$번 세분한 단체 근사이다. (2)를 쓴다. (i) (iii)에서 $N = 0$으로 둔다. $\operatorname{Sd}^0 K = K$이고 $\beta_K^0$은 항등함수이며(거듭한 무게중심 세분의 정의와 (2)의 (i)), $\lambda^{K,0}$은 항등 사슬 사상이다. (ii) [[realization-of-a-simplicial-map|단체 사상의 실현]]의 (4)에 의해 $X_K$의 항등함수는 $V(K)$의 항등함수의 실현이다. (i)과 함자성과 동형 불변성의 (1)을 쓴다.

**(4)의 증명.** 단체 근사의 (4)에 의해 $\ell_K^N$은 $X_K$의 항등함수의 $N$번 세분한 단체 근사이고, 같은 항목의 (7)의 마지막 문장에 의해 $\beta_K^N : X_J \to X_K$의 $0$번 세분한 단체 근사이다. (2)를 복합체 $J$, $K$와 $0$번 세분한 단체 근사 $\ell_K^N$에 쓰면 첫째 식을 얻는다. $\beta_K^N$은 거듭한 무게중심 세분의 (2)의 (iii)에 의해 위상동형사상이므로 $(\beta_K^N)^{-1}$은 연속이고, $V(J)$의 항등함수를 $J$에서 $J$로의 단체 사상 $f$로 보면 $X_f$는 $X_J$의 항등함수이다. (3)의 (iii)을 이 $f$에 쓰면
$$
\begin{aligned}
&H_p^{K,J}\bigl((\beta_K^N)^{-1}\bigr) \\
&\quad = H_p(f_\# \circ \lambda^{K,N}) \\
&\quad = H_p(\lambda^{K,N})
\end{aligned}
$$
이다. 둘은 $A_N$과 $A_N^{-1}$이므로 서로 역인 동형사상이다.

**(5)의 증명.** 기하적 실현의 (2)의 (i)에 의해 $\operatorname{car}_L(x_0)$은 $L$의 단체이므로 공집합이 아니다. $v \in \operatorname{car}_L(x_0)$이라 하고, 모든 값이 $v$인 함수를 $g : V(K) \to V(L)$이라 하자. 단체 근사의 (6)에 의해 $g$는 $\varphi$의 $0$번 세분한 단체 근사이므로 (2)에 의해 $H_p^{K,L}(\varphi) = H_p(g_\#)$이다. $p \ge 1$이면 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 (3)에 의해 $(g_\#)_p$가 영 준동형이고, $p < 0$이면 정의에 의해 그렇다. 그러므로 $p \ne 0$이면 $H_p(g_\#)$는 영 준동형이다. $p = 0$이면 같은 항목의 (5)에 의해 모든 $u \in V(K)$에서 $(g_\#)_0(e_{\{u\}}) = e_{\{v\}}$이다. 두 $R$-준동형 $(g_\#)_0$과, $c$를 $\varepsilon^K(c)\,e_{\{v\}}$로 보내는 함수는 모든 $e_{\{u\}}$에서 값이 같으므로 [[chain-group|사슬군]]의 (4)에 의해 같다. 이것이 (ii)이다.

**(6)의 증명.** $\varphi$의 단체 근사 하나를 $(N, g)$라 하고(단체 근사 정리의 (2)) $J = \operatorname{Sd}^N K$라 하자.

(i) (2)에 의해 $c' + B_0(L; R) = (g_\#)_0(\lambda_0^{K,N}(c)) + B_0(L; R)$이다. [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (1)에 의해 $\varepsilon^L$은 $B_0(L; R)$에서 $0$이므로
$$
\begin{aligned}
\varepsilon^L(c') &= \varepsilon^L\bigl((g_\#)_0(\lambda_0^{K,N}(c))\bigr) \\
&= \varepsilon^J(\lambda_0^{K,N}(c)) \\
&= \varepsilon^K(c)
\end{aligned}
$$
이다. 둘째 등호는 인접한 단체 사상의 (4)의 (i), 셋째 등호는 무게중심 세분은 호몰로지를 바꾸지 않는다는 정리의 (4)의 (i)이다.

(ii) $K \ne \emptyset$이면 $X_K \ne \emptyset$이고($v \in V(K)$이면 기하적 실현의 (2)의 (iv)에 의해 $e_{K,v} \in X_K$이다) $\varphi$의 값이 $X_L$에 있으므로 $X_L \ne \emptyset$, 곧 $L \ne \emptyset$이다. $p \ne 0$이면 축약 호몰로지는 호몰로지와 같은 가군이므로 보일 것이 없다. $p = 0$이고 $x = c + B_0(K; R) \in \tilde{H}_0(K; R)$이면 첨가 사상과 축약 호몰로지의 (1)의 (ii)에 의해 $\varepsilon^K(c) = 0$이다. $H_0^{K,L}(\varphi)(x) = c' + B_0(L; R)$로 쓰면 (i)에 의해 $\varepsilon^L(c') = 0$이고, 다시 (1)의 (ii)에 의해 이것은 $\tilde{H}_0(L; R)$의 원소이다. 제한하고 공역을 줄인 함수가 $R$-준동형인 것은 가군 준동형과 동형사상의 (5)이다.

(iii) $p \ne 0$이면 (5)의 (i)이다. $p = 0$이고 $c + B_0(K; R) \in \tilde{H}_0(K; R)$이면 $\varepsilon^K(c) = 0$이므로 (5)의 (ii)에 의해 그 상은 $0$이다.

**(7)의 증명.** $K^{(p)} = \emptyset$이면 [[simplicial-homology|단체 호몰로지]]의 (3)에 의해 $H_p(K; R)$가 영가군이고, $L^{(p)} = \emptyset$이면 $H_p(L; R)$가 영가군이다. 어느 쪽이든 그 사이의 $R$-준동형은 영 준동형뿐이다.
:::

## 예시와 반례

:::example[둘레를 두 바퀴 도는 함수]
$P$를 $\{0, 1, 2\}$ 위의 [[simplicial-complex-examples|단체의 둘레]]라 하고, [[simplicial-approximation-examples|단체 근사의 예]]의 (2)의 단체 사상 $g : \operatorname{Sd} P \to P$와 연속함수 $\varphi = X_g \circ \beta_P^{-1} : X_P \to X_P$를 봅시다. $g$는 $1, 5, 4, 20, 16, 17$을 차례로 $0, 1, 2, 0, 1, 2$로 보냅니다. $z = e_{\{0,1\}} - e_{\{0,2\}} + e_{\{1,2\}}$는 $P$의 $1$-순환이고, [[subdivision-chain-map-examples|세분 사슬 사상의 계산]]의 (4)에 의해
$$
\begin{aligned}
\lambda^P_1(z) ={} &e_{\{1,5\}} - e_{\{4,5\}} \\
&+ e_{\{4,20\}} - e_{\{16,20\}} \\
&+ e_{\{16,17\}} - e_{\{1,17\}}
\end{aligned}
$$
입니다. 여기에 $(g_\#)_1$을 쓰면, 차례대로 $e_{\{0,1\}}$, $e_{\{1,2\}}$, $-e_{\{0,2\}}$, $e_{\{0,1\}}$, $e_{\{1,2\}}$, $-e_{\{0,2\}}$가 나옵니다. 예를 들어 둘째 항은 $g(4) = 2$, $g(5) = 1$이므로 $-[2, 1] = e_{\{1,2\}}$입니다. 모두 더하면 $2z$이고, (2)에 의해
$$
\begin{aligned}
&H_1^{P,P}(\varphi)\bigl(z + B_1(P; R)\bigr) \\
&\quad = 2z + B_1(P; R)
\end{aligned}
$$
입니다. [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (2)의 (i)에 의해 $H_1(P; R)$의 원소는 $rz + B_1(P; R)$의 꼴이므로 $H_1^{P,P}(\varphi)$는 $2$배입니다. $R = \mathbb{Z}$이면 한 바퀴를 두 바퀴로 보낸다는 것이 수 $2$로 나타나고, $\mathbb{Z}_2$처럼 $R$에서 $2 = 0$이면 영 준동형입니다.
:::

:::example[꼭짓점을 1만큼 옮긴 복합체]
$K$가 빈 복합체가 아니고, $K'$이 $K$의 모든 꼭짓점에 $1$을 더해 얻은 복합체라 합시다. 실현의 좌표는 가장 작은 꼭짓점부터 센 자리로 정하므로 $X_{K'}$과 $X_K$는 같은 공간입니다. 그러나 $K^{(p)} \ne \emptyset$이면 $H_p(K; R)$와 $H_p(K'; R)$는 서로 다른 단체들의 사슬로 만든 서로 다른 가군입니다. $X_K$의 항등함수를 $X_K$에서 $X_{K'}$으로의 함수로 본 것은, 꼭짓점에 $1$을 더하는 단체 사상 $h : K \to K'$의 실현입니다. 그래서 $H_p^{K,K}$는 이 함수에 항등함수를, $H_p^{K,K'}$은 $H_p(h_\#)$를 대응시킵니다. 함수는 하나이지만 $K^{(p)} \ne \emptyset$이면 두 준동형은 공역이 다릅니다.
:::

:::counterexample[단체 근사가 아닌 단체 사상으로 계산하면]
$P$와 $z$를 위의 예와 같게 하고 $R = \mathbb{Z}$, $\varphi$를 $X_P$의 항등함수라 합시다. 모든 값이 $0$인 $g : V(P) \to V(P)$도 $P$에서 $P$로의 단체 사상입니다. 그러나 $H_1(g_\#)$는 영 준동형이고, (3)의 (ii)에 의해 $H_1^{P,P}(\varphi)$는 항등함수입니다. $H_1(P; \mathbb{Z})$는 영가군이 아니므로 둘은 다릅니다. $g$는 $\varphi$의 단체 근사가 아닙니다. 등식은 $\varphi$의 단체 근사에서만 요구하는 것입니다.
:::

## 확인 질문

:::check[세분하지 않아도 단체 근사가 있을 때]
$g$가 $\varphi$의 $0$번 세분한 단체 근사이면 $H_p^{K,L}(\varphi)$는 무엇입니까?

---

$H_p(g_\#)$입니다. $\ell_K^0$이 항등함수이므로 (2)에서 $H_p((\ell_K^0)_\#)$가 항등함수입니다. $\varphi$가 $X_g$와 같을 필요는 없습니다.
:::

:::check[상수함수와 0번째 호몰로지]
$K$가 $\{0\}$과 $\{1\}$ 두 단체로만 이루어진 복합체이고 $\varphi : X_K \to X_K$가 모든 점을 꼭짓점 $0$의 점으로 보낸다고 합시다. $H_0^{K,K}(\varphi)$는 $a e_{\{0\}} + b e_{\{1\}}$의 류를 어디로 보냅니까? $\tilde{H}_0$에서는 어떻습니까?

---

(5)의 (ii)에서 $\operatorname{car}_K(x_0) = \{0\}$이므로 $(a + b)e_{\{0\}}$의 류로 보냅니다. 예를 들어 $e_{\{0\}}$의 류는 $0$이 아니고 제자리로 가므로 이것은 영 준동형이 아닙니다. $\tilde{H}_0(K; R)$의 원소는 $a + b = 0$인 류이므로 모두 $0$으로 갑니다.
:::

:::check[두 근사의 값이 다를 때]
$g$와 $g'$이 $\varphi$의 서로 다른 두 단체 근사이고 세분한 횟수도 같다고 합시다. $K$의 $p$-순환 $z$에서 두 사슬 $(g_\#)_p(\lambda^{K,N}_p(z))$와 $(g'_\#)_p(\lambda^{K,N}_p(z))$는 같습니까?

---

같다고 할 수 없습니다. 예를 들어 $K$가 점 복합체이고 $\varphi$의 값이 변의 가운데 점이면 $g$와 $g'$은 그 점을 변의 서로 다른 두 끝점으로 보낼 수 있고, 두 $0$-사슬은 $e_{\{0\}}$과 $e_{\{1\}}$처럼 다릅니다. 같은 것은 두 사슬의 호몰로지류입니다. (2)에 의해 둘 다 $H_p^{K,L}(\varphi)$의 값이기 때문입니다.
:::
