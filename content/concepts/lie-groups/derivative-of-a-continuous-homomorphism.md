---
title: 연속 준동형이 주는 리 대수 준동형
title_en: The Lie Algebra Homomorphism of a Continuous Homomorphism
aliases: [준동형의 미분, 유도된 리 대수 준동형, derivative of a homomorphism, induced Lie algebra homomorphism]
kind: theorem
field: lie-groups
msc: ["22E15", "17B05"]
level: undergrad
summary: 행렬군의 연속 준동형 φ 마다 φ(exp(tX)) = exp(tLie(φ)X) 인 함수 Lie(φ) 가 리 대수 사이에 하나 있고, 이것은 실선형이며 리 괄호와 켤레와 합성을 지킨다. 행렬의 부분공간 위의 실선형사상이 노름으로 어림되고 미분과 바뀐다는 것도 보인다.
proof: full
requires: [closed-matrix-group, continuous-homomorphism-of-matrix-groups, lie-algebra-of-a-matrix-group, lie-algebra, matrix-exponential, matrix-space-metric, one-parameter-subgroup, complex-matrix-exponential-laws, lie-product-formula, linear-map, composition-of-continuous-maps, continuity-preserves-convergence, limit-unique-in-hausdorff, metric-space-is-hausdorff, group-homomorphism, orthonormal-basis-exists, orthonormal-list, cauchy-schwarz-inequality, dimension-of-subspace, continuity-in-metric-spaces, open-set-in-metric-space, interval, lie-algebras-of-classical-groups, special-unitary-group, rotation-group]
sources:
  - ref: hall-groups-and-representations
    loc: "2장 Matrix Lie Groups, 7절 Lie Groups, Proposition 2.16, p.22; 3장 Lie Algebras and the Exponential Mapping, 6절 Properties of the Lie Algebra, Theorem 3.18 과 그 다음 두 문단, p.41, 증명 p.42–43; 10절 Exercises, 연습문제 6, p.51"
    checked: original
    note: "출처는 모든 X 에서 e^X 의 φ 에 의한 값이 X 의 상의 지수가 되는 실선형사상이 하나 있다고 진술하고, 켤레, 괄호, 0 에서의 도함수, 합성의 식을 더한다. (1)–(4)와 (5)의 (i)의 합성의 식에 해당한다. 합을 지킨다는 것에는 출처도 리 곱 공식을 쓰고, 괄호를 지킨다는 것은 출처도 켤레의 식을 0 에서 미분하여 얻는다. 미분과 실선형사상을 바꾸는 근거인 (6)은 이 항목이 따로 진술하고 증명한다. 출처는 Step 5 에서 'a derivative commutes with a linear transformation' 이라고만 적는다. Proposition 2.16 은 행렬군의 연속 준동형이 매끄럽다는 진술이고, 증명은 다른 책을 가리킨다. 연습문제 6 은 동형인 두 군의 리 대수가 동형이라는 것이다((5)의 (iii))."
  - ref: gorodnik-lie-groups
    loc: "1.3절 Lie-group homomorphisms, Theorem 1.12 와 증명, p.10; Corollary 1.13, p.11"
    checked: original
    note: "출처의 정리는 Df 가 리 대수 준동형이고 exp 와 교환한다는 것이다. 출처는 합의 식을 작은 X₁, X₂ 에서만 확인하면 된다고 하고 행렬 지수의 단사를 쓴다. 이 항목은 모든 실수 t 에서 두 지수가 같다는 것에서 바로 얻는다. Corollary 1.13 의 해석적이라는 결론은 이 항목에서 다루지 않는다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "1.3절 Exponential map and adjoint representation, Proposition 1.35 와 증명, p.16; 1.4절 Closed subgroups, Corollary 1.52 와 증명, p.22"
    checked: original
    note: "미분가능한 준동형 φ 에 대하여 φ ∘ exp 과 exp ∘ dφ 가 같다는 명제이다. 출처의 리 군 준동형은 매끄러운 것이고, 이 항목은 연속만 가정한다. Corollary 1.52 는 연속 준동형이 매끄럽다는 것을 그래프가 닫힌 부분군이라는 것으로 보인다."
  - ref: etingof-lie-groups
    loc: "7.1절 The exponential map, Theorem 7.5 의 (iii), p.42; 7.2절 The commutator, 첫 문단, p.43, Proposition 7.11 의 (i), p.44; 3.2절 Coverings of Lie groups, Example 3.8 의 1, p.24"
    checked: original
    note: "지수 함수가 준동형과 교환한다는 진술이다((1)의 식). Proposition 7.11 의 (i)은 준동형의 미분이 괄호를 지킨다는 것이다((2)). 7.2절은 일반적으로 exp(x + y) 와 exp(x)exp(y) 가 다르다는 말로 시작하고, 이것은 반례 '합을 지키지 않는 규칙' 과 겹친다. Example 3.8 의 1 은 z 를 zⁿ 으로 보내는 원의 준동형이고, 둘째 확인 질문은 n = 3 인 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$와 $F'$은 각각 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$, $m$은 자연수이다. $G$는 $F$ 위의 $n \times n$ [[closed-matrix-group|닫힌 행렬군]], $H$는 $F'$ 위의 $m \times m$ 닫힌 행렬군이고, $\varphi : G \to H$는 [[continuous-homomorphism-of-matrix-groups|행렬군의 연속 준동형]]이다. $\operatorname{Lie}(G)$는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]], 리 괄호 $[X, Y] = XY - YX$와 리 대수 준동형은 [[lie-algebra|리 대수]], $\exp$는 [[matrix-exponential|행렬 지수]], 노름 $\lVert \cdot \rVert_F$와 $\mathbb{R}$ 위의 부분공간은 [[matrix-space-metric|행렬 공간의 노름과 거리]], 행렬값 함수의 미분은 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 것이다. $F$나 $F'$이 $\mathbb{C}$여도 $\operatorname{Lie}(G)$와 $\operatorname{Lie}(H)$는 $\mathbb{R}$ 위의 벡터공간으로만 본다.

1. (정의) $X \in \operatorname{Lie}(G)$마다, 모든 실수 $t$에서
   $$
   \begin{aligned}
   &\varphi(\exp(tX)) \\
   &\quad = \exp\bigl(t\operatorname{Lie}(\varphi)X\bigr)
   \end{aligned}
   $$
   인 $\operatorname{Lie}(\varphi)X \in \operatorname{Lie}(H)$가 정확히 하나 있다. 이로써 함수 $\operatorname{Lie}(\varphi) : \operatorname{Lie}(G) \to \operatorname{Lie}(H)$를 정한다. 특히 $\varphi(\exp(X)) = \exp(\operatorname{Lie}(\varphi)X)$이다. $\operatorname{Lie}(\varphi)X$는 $t$에서의 값이 $\varphi(\exp(tX))$인 함수의 $0$에서의 미분계수이다.
2. (리 대수 준동형) $\operatorname{Lie}(\varphi)$는 $\mathbb{R}$-선형사상이고, 모든 $X, Y \in \operatorname{Lie}(G)$에서
   $$
   \begin{aligned}
   &\operatorname{Lie}(\varphi)[X, Y] \\
   &\quad = \bigl[\operatorname{Lie}(\varphi)X,\ \operatorname{Lie}(\varphi)Y\bigr]
   \end{aligned}
   $$
   이다. 곧 $\mathbb{R}$ 위의 리 대수 준동형이다.
3. (켤레) $A \in G$이고 $X \in \operatorname{Lie}(G)$이면
   $$
   \begin{aligned}
   &\operatorname{Lie}(\varphi)(AXA^{-1}) \\
   &\quad = \varphi(A)\bigl(\operatorname{Lie}(\varphi)X\bigr)\varphi(A)^{-1}
   \end{aligned}
   $$
   이다.
4. (유일성) $L : \operatorname{Lie}(G) \to \operatorname{Lie}(H)$가 $\mathbb{R}$-선형사상이고 모든 $X \in \operatorname{Lie}(G)$에서 $\varphi(\exp(X)) = \exp(L(X))$이면 $L = \operatorname{Lie}(\varphi)$이다.
5. (합성과 제한) $K$도 닫힌 행렬군이고 $\psi : H \to K$가 연속 준동형이라 하자.
   - (i) $\operatorname{Lie}(\psi \circ \varphi) = \operatorname{Lie}(\psi) \circ \operatorname{Lie}(\varphi)$이고, $\operatorname{Lie}(i_G)$는 $\operatorname{Lie}(G)$의 항등함수이다. 자명한 준동형 $G \to H$의 $\operatorname{Lie}$는 모든 값이 $O$이다.
   - (ii) $G_1 \subseteq G$, $H_1 \subseteq H$가 닫힌 행렬군이고 $\varphi(G_1) \subseteq H_1$이면, $\varphi$를 제한한 연속 준동형 $G_1 \to H_1$의 $\operatorname{Lie}$는 $\operatorname{Lie}(\varphi)$를 $\operatorname{Lie}(G_1)$로 제한한 것이다.
   - (iii) $\varphi$가 행렬군의 동형사상이면 $\operatorname{Lie}(\varphi)$는 리 대수의 동형사상이고 $\operatorname{Lie}(\varphi)^{-1} = \operatorname{Lie}(\varphi^{-1})$이다.
6. (실선형사상의 어림과 미분) $p$, $q$, $r$, $s$는 자연수이고, $E$는 $M_{p \times q}(F)$의 $\mathbb{R}$ 위의 부분공간이며, $L : E \to M_{r \times s}(F')$은 $\mathbb{R}$-선형사상이라 하자.
   - (i) 모든 $Z \in E$에서 $\lVert L(Z) \rVert_F \le c\,\lVert Z \rVert_F$인 실수 $c \ge 0$이 있다. 따라서 $L$은 연속이다.
   - (ii) $J$가 [[interval|구간]]이고 $t \in J$이며, 함수 $\Gamma : J \to M_{p \times q}(F)$의 값이 모두 $E$에 속하고 $\Gamma$가 $t$에서 미분가능하다고 하자. 그러면 $\Gamma'(t) \in E$이고, $s$에서의 값이 $L(\Gamma(s))$인 함수는 $t$에서 미분가능하며 그 미분계수는 $L(\Gamma'(t))$이다.
:::

:::english
Let each of $F$ and $F'$ be $\mathbb{R}$ or $\mathbb{C}$ and let $n$, $m$ be natural numbers. Let $G$ be an $n \times n$ closed matrix group over $F$, let $H$ be an $m \times m$ closed matrix group over $F'$, and let $\varphi : G \to H$ be a continuous homomorphism of matrix groups. Even if $F$ or $F'$ is $\mathbb{C}$, we regard $\operatorname{Lie}(G)$ and $\operatorname{Lie}(H)$ only as vector spaces over $\mathbb{R}$.

1. (Definition) For each $X \in \operatorname{Lie}(G)$ there is exactly one $\operatorname{Lie}(\varphi)X \in \operatorname{Lie}(H)$ such that, for every real $t$,
   $$
   \begin{aligned}
   &\varphi(\exp(tX)) \\
   &\quad = \exp\bigl(t\operatorname{Lie}(\varphi)X\bigr).
   \end{aligned}
   $$
   This defines a function $\operatorname{Lie}(\varphi) : \operatorname{Lie}(G) \to \operatorname{Lie}(H)$. In particular $\varphi(\exp(X)) = \exp(\operatorname{Lie}(\varphi)X)$. The matrix $\operatorname{Lie}(\varphi)X$ is the derivative at $0$ of the function whose value at $t$ is $\varphi(\exp(tX))$.
2. (A Lie algebra homomorphism) $\operatorname{Lie}(\varphi)$ is $\mathbb{R}$-linear, and for all $X, Y \in \operatorname{Lie}(G)$,
   $$
   \begin{aligned}
   &\operatorname{Lie}(\varphi)[X, Y] \\
   &\quad = \bigl[\operatorname{Lie}(\varphi)X,\ \operatorname{Lie}(\varphi)Y\bigr].
   \end{aligned}
   $$
   That is, it is a homomorphism of Lie algebras over $\mathbb{R}$.
3. (Conjugation) If $A \in G$ and $X \in \operatorname{Lie}(G)$, then
   $$
   \begin{aligned}
   &\operatorname{Lie}(\varphi)(AXA^{-1}) \\
   &\quad = \varphi(A)\bigl(\operatorname{Lie}(\varphi)X\bigr)\varphi(A)^{-1}.
   \end{aligned}
   $$
4. (Uniqueness) If $L : \operatorname{Lie}(G) \to \operatorname{Lie}(H)$ is $\mathbb{R}$-linear and $\varphi(\exp(X)) = \exp(L(X))$ for every $X \in \operatorname{Lie}(G)$, then $L = \operatorname{Lie}(\varphi)$.
5. (Composition and restriction) Let $K$ be another closed matrix group and let $\psi : H \to K$ be a continuous homomorphism.
   - (i) $\operatorname{Lie}(\psi \circ \varphi) = \operatorname{Lie}(\psi) \circ \operatorname{Lie}(\varphi)$, and $\operatorname{Lie}(i_G)$ is the identity function of $\operatorname{Lie}(G)$. For the trivial homomorphism $G \to H$, every value of $\operatorname{Lie}$ is $O$.
   - (ii) If $G_1 \subseteq G$ and $H_1 \subseteq H$ are closed matrix groups with $\varphi(G_1) \subseteq H_1$, then $\operatorname{Lie}$ of the restricted continuous homomorphism $G_1 \to H_1$ is the restriction of $\operatorname{Lie}(\varphi)$ to $\operatorname{Lie}(G_1)$.
   - (iii) If $\varphi$ is an isomorphism of matrix groups, then $\operatorname{Lie}(\varphi)$ is an isomorphism of Lie algebras and $\operatorname{Lie}(\varphi)^{-1} = \operatorname{Lie}(\varphi^{-1})$.
6. (Bounds and derivatives for real-linear maps) Let $p$, $q$, $r$, $s$ be natural numbers, let $E$ be a subspace of $M_{p \times q}(F)$ over $\mathbb{R}$ and let $L : E \to M_{r \times s}(F')$ be $\mathbb{R}$-linear.
   - (i) There is a real number $c \ge 0$ with $\lVert L(Z) \rVert_F \le c\,\lVert Z \rVert_F$ for every $Z \in E$. Hence $L$ is continuous.
   - (ii) Let $J$ be an interval, let $t \in J$, and let $\Gamma : J \to M_{p \times q}(F)$ be a function whose values all lie in $E$ and which is differentiable at $t$. Then $\Gamma'(t) \in E$, and the function whose value at $s$ is $L(\Gamma(s))$ is differentiable at $t$ with derivative $L(\Gamma'(t))$.
:::

## 직관

일정한 속도로 도는 기계 $\exp(tX)$를 연속 준동형 $\varphi$로 다른 기계에 옮겨 봅시다. 준동형은 "$s$초 돌고 다시 $t$초 돌기"를 그대로 옮기므로, 옮긴 것도 일정한 속도로 도는 기계입니다. 그래서 $\varphi$는 속도 $X$를 속도 $\operatorname{Lie}(\varphi)X$로 옮기는 규칙을 하나 정합니다. 곱셈을 지키는 함수 $\varphi$에서 덧셈과 실수배를 지키는 함수 $\operatorname{Lie}(\varphi)$를 얻는다는 것이 이 정리의 쓸모입니다. 뒤의 것은 기저에서의 값만 알면 됩니다.

$\varphi$에 미분가능하다는 가정은 두지 않았습니다. 연속인 한 매개변수 부분군이 저절로 $\exp(tX)$ 꼴이라는 [[one-parameter-subgroup]]의 결과가 그 일을 대신합니다.

실수배를 지키는 것은 시간을 빠르게 흘리는 것으로 바로 보입니다. 합을 지키는 데에는 리 곱 공식이 필요합니다. $X$로 조금, $Y$로 조금 가기를 번갈아 하면 $X + Y$로 가는 것에 가까워지고, 연속인 $\varphi$는 이 "가까워진다"를 옮깁니다. (6)은 이 뒤에 숨은 작은 사실입니다. 유한차원에서 실선형사상은 값을 정해진 배수보다 더 키우지 못하고, 그래서 미분한 뒤에 옮겨도 옮긴 뒤에 미분해도 같습니다.

## 증명

:::idea
$\varphi$에 $\exp(tX)$를 넣은 것은 다시 한 매개변수 부분군이므로 $\exp(tX')$ 꼴이다. 이 $X'$을 값으로 하는 함수가 합을 지킨다는 것은 리 곱 공식으로, 괄호를 지킨다는 것은 켤레의 식을 미분하여 얻는다.
:::

:::hint
두 실수 $s$, $t$에 대하여 $\varphi(\exp((s + t)X))$를 두 값의 곱으로 써 본다. $\mathbb{R}$에서 $GL_m(F')$으로의 이 함수는 연속인가?
:::

:::hint
$\exp(t(X + Y))$는 $\exp(\frac{t}{k}X)$와 $\exp(\frac{t}{k}Y)$로 만든 어떤 수열의 극한인가? 그 수열의 각 항에 $\varphi$를 적용하면 무엇이 되는가?
:::

:::hint
$A = \exp(tX)$일 때 (3)의 양쪽은 $t$의 함수이다. $0$에서의 미분계수를 비교한다.
:::

:::proof
"법칙의 ($n$)"은 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]], "노름의 ($n$)"은 [[matrix-space-metric|행렬 공간의 노름과 거리]], "리 대수의 ($n$)"은 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]]의 번호이다. (6)을 먼저 증명하고, 그 증명은 (1)–(5)를 쓰지 않는다. $X, Y \in \operatorname{Lie}(G)$이고, (1)을 증명한 뒤에는 $\widetilde{X} = \operatorname{Lie}(\varphi)X$, $\widetilde{Y} = \operatorname{Lie}(\varphi)Y$로 쓴다.

**(6)의 증명.** (i) $M_{p \times q}(F)$에 노름의 (1)의 (iv)의 실내적 $\langle \cdot, \cdot \rangle$을 준다. 그 노름은 $\lVert \cdot \rVert_F$이다. $M_{p \times q}(F)$는 유한차원인 실벡터공간이므로(노름의 (5)의 (i)) 부분공간 $E$도 유한차원이고([[dimension-of-subspace|부분공간의 차원]]), $E$를 생성하는 정규직교 열 $B_1, \dots, B_d$가 있다([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (3)). $d = \dim E$이다. $Z \in E$이면 $Z = \langle Z, B_1 \rangle B_1 + \cdots + \langle Z, B_d \rangle B_d$이고([[orthonormal-list|직교하는 열과 정규직교 열]]의 (1)), $|\langle Z, B_k \rangle| \le \lVert Z \rVert_F \lVert B_k \rVert_F = \lVert Z \rVert_F$이다([[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]). 따라서 $c$를 $\lVert L(B_1) \rVert_F + \cdots + \lVert L(B_d) \rVert_F$로 두면
$$
\begin{aligned}
&\lVert L(Z) \rVert_F \\
&\quad \le |\langle Z, B_1 \rangle|\,\lVert L(B_1) \rVert_F + \cdots \\
&\qquad + |\langle Z, B_d \rangle|\,\lVert L(B_d) \rVert_F \\
&\quad \le c\,\lVert Z \rVert_F
\end{aligned}
$$
이다. $d = 0$이면 $E = \{O\}$이고 $c = 0$이다. $Z, Z' \in E$이면 $\lVert L(Z) - L(Z') \rVert_F \le c\,\lVert Z - Z' \rVert_F$이므로, $\varepsilon > 0$에 대하여 $\delta = \varepsilon / (c + 1)$로 두면 [[continuity-in-metric-spaces|거리공간에서의 연속]]의 (2)에 의해 $L$은 연속이다.

(ii) $D = \Gamma'(t)$라 하고 $\varepsilon > 0$이라 하자. 법칙의 (5)의 (iv)에 의해 $\delta > 0$이 있어 $|s - t| < \delta$인 모든 $s \in J$에서 $\lVert \Gamma(s) - \Gamma(t) - (s - t)D \rVert_F \le \varepsilon|s - t|$이다. $J$는 구간이므로 이런 $s$ 가운데 $s \ne t$인 것이 있고, $Z = (s - t)^{-1}(\Gamma(s) - \Gamma(t))$는 $E$의 원소이며 $\lVert Z - D \rVert_F \le \varepsilon$이다. $\varepsilon$이 임의이고 $E$는 닫힌집합이므로(노름의 (6)) $D \in E$이다([[open-set-in-metric-space|거리공간의 열린집합]]의 (3)). 이제 $\Gamma(s) - \Gamma(t) - (s - t)D \in E$에 (i)을 쓰면, 같은 $s$에서
$$
\begin{aligned}
&\lVert L(\Gamma(s)) - L(\Gamma(t)) \\
&\qquad - (s - t)L(D) \rVert_F \\
&\quad \le c\,\varepsilon\,|s - t|
\end{aligned}
$$
이다. $\varepsilon$ 자리에 $\varepsilon / (c + 1)$을 쓰면 법칙의 (5)의 (iv)에 의해 결론을 얻는다.

**(1)의 증명.** $X \in \operatorname{Lie}(G)$이면 모든 실수 $t$에서 $\exp(tX) \in G$이므로 $\gamma(t) = \varphi(\exp(tX))$로 함수 $\gamma : \mathbb{R} \to GL_m(F')$을 정할 수 있다. $t$에서의 값이 $\exp(tX)$인 함수는 연속인 준동형이고([[one-parameter-subgroup|한 매개변수 부분군]]의 (1)) $\varphi$도 그러하므로, 합성 $\gamma$는 연속이고([[composition-of-continuous-maps|연속함수의 합성]]의 (1)) 준동형이다([[group-homomorphism|군 준동형]]의 (4)). 곧 $\gamma$는 $GL_m(F')$의 한 매개변수 부분군이고, 한 매개변수 부분군의 (2)에 의해 모든 $t$에서 $\gamma(t) = \exp(tX')$인 $X' \in M_{m \times m}(F')$이 정확히 하나 있으며 $X' = \gamma'(0)$이다. $\gamma$의 값이 모두 $H$에 속하므로 리 대수의 (4)에 의해 $X' \in \operatorname{Lie}(H)$이다. 이 $X'$이 $\operatorname{Lie}(\varphi)X$이다.

**(2)의 증명, 실선형.** $a$가 실수이면 $\varphi(\exp(t(aX))) = \varphi(\exp((ta)X)) = \exp(ta\widetilde{X}) = \exp(t(a\widetilde{X}))$이다. (1)의 유일성에 의해 $\operatorname{Lie}(\varphi)(aX) = a\widetilde{X}$이다.

$t$를 실수라 하고, 자연수 $k$에 대하여
$$
\begin{aligned}
A_k &= \bigl(\exp(\tfrac{t}{k}X)\exp(\tfrac{t}{k}Y)\bigr)^k, \\
B_k &= \bigl(\exp(\tfrac{t}{k}\widetilde{X})\exp(\tfrac{t}{k}\widetilde{Y})\bigr)^k
\end{aligned}
$$
로 둔다. $A_k \in G$이고, $\varphi$가 준동형이므로 (1)에 의해 $\varphi(A_k) = B_k$이다. [[lie-product-formula|리 곱 공식]]의 (3)을 $tX$, $tY$에 쓰면 $(A_k)$는 $\exp(t(X + Y))$로 수렴하고, 리 대수의 (1)에 의해 $X + Y \in \operatorname{Lie}(G)$이므로 극한은 $G$의 원소이다. $G$의 거리는 행렬 사이의 거리이므로 $(A_k)$는 $G$에서도 수렴한다. $\varphi$가 연속이므로 $(\varphi(A_k))$는 $\varphi(\exp(t(X + Y)))$로 수렴한다([[continuity-preserves-convergence|연속함수는 수열의 수렴을 보존한다]]의 (1)). 한편 리 곱 공식을 $t\widetilde{X}$, $t\widetilde{Y}$에 쓰면 $(B_k)$는 $\exp(t(\widetilde{X} + \widetilde{Y}))$로 수렴한다. 거리공간에서 극한은 하나뿐이므로([[metric-space-is-hausdorff|거리공간과 하우스도르프 공간]]의 (1), [[limit-unique-in-hausdorff]]의 (1))
$$
\begin{aligned}
&\varphi\bigl(\exp(t(X + Y))\bigr) \\
&\quad = \exp\bigl(t(\widetilde{X} + \widetilde{Y})\bigr)
\end{aligned}
$$
이다. 모든 실수 $t$에서 그러하므로 (1)의 유일성에 의해 $\operatorname{Lie}(\varphi)(X + Y) = \widetilde{X} + \widetilde{Y}$이다.

**(3)의 증명.** $A \in G$라 하자. 리 대수의 (2)에 의해 $AXA^{-1} \in \operatorname{Lie}(G)$이다. 모든 실수 $t$에서 [[matrix-exponential|행렬 지수]]의 (7)을 두 번 쓰면
$$
\begin{aligned}
&\varphi\bigl(\exp(tAXA^{-1})\bigr) \\
&\quad = \varphi\bigl(A\exp(tX)A^{-1}\bigr) \\
&\quad = \varphi(A)\exp(t\widetilde{X})\varphi(A)^{-1} \\
&\quad = \exp\bigl(t\,\varphi(A)\widetilde{X}\varphi(A)^{-1}\bigr)
\end{aligned}
$$
이다. $\varphi(A) \in H$이므로 $\varphi(A)\widetilde{X}\varphi(A)^{-1} \in \operatorname{Lie}(H)$이고, (1)의 유일성을 쓴다.

**(2)의 증명, 괄호.** 실수 $t$에 대하여 $\Gamma(t) = \exp(tX)\,Y\exp(-tX)$로 두자. $\exp(-tX) = \exp(tX)^{-1}$이므로(법칙의 (2)) 리 대수의 (2)에 의해 $\Gamma(t) \in \operatorname{Lie}(G)$이다. 법칙의 (5)의 (ii)와 (6)에 의해 $\Gamma$는 $0$에서 미분가능하고 $\Gamma'(0) = XY - YX = [X, Y]$이다. (3)에서 $A = \exp(tX)$로 두면
$$
\begin{aligned}
&\operatorname{Lie}(\varphi)(\Gamma(t)) \\
&\quad = \exp(t\widetilde{X})\,\widetilde{Y}\exp(-t\widetilde{X})
\end{aligned}
$$
이다. $\operatorname{Lie}(\varphi)$는 실선형이므로 (6)의 (ii)에 의해 왼쪽의 $0$에서의 미분계수는 $\operatorname{Lie}(\varphi)[X, Y]$이다. 오른쪽의 $0$에서의 미분계수는 같은 계산으로 $\widetilde{X}\widetilde{Y} - \widetilde{Y}\widetilde{X} = [\widetilde{X}, \widetilde{Y}]$이다. 두 함수가 같으므로 미분계수도 같다.

**(4)의 증명.** $X \in \operatorname{Lie}(G)$이고 $t$가 실수이면 $tX \in \operatorname{Lie}(G)$이고 $\varphi(\exp(tX)) = \exp(L(tX)) = \exp(tL(X))$이다. (1)의 유일성에 의해 $L(X) = \operatorname{Lie}(\varphi)X$이다.

**(5)의 증명.** (i) $\psi \circ \varphi$는 연속 준동형이고([[continuous-homomorphism-of-matrix-groups|행렬군의 연속 준동형]]의 (3)의 (i)), 모든 실수 $t$에서
$$
\begin{aligned}
&\psi\bigl(\varphi(\exp(tX))\bigr) = \psi(\exp(t\widetilde{X})) \\
&\quad = \exp\bigl(t\operatorname{Lie}(\psi)\widetilde{X}\bigr)
\end{aligned}
$$
이므로 (1)의 유일성을 쓴다. $i_G(\exp(tX)) = \exp(tX)$이고, 자명한 준동형에서는 $I_m = \exp(tO)$이다.

(ii) 제한한 것은 행렬군의 연속 준동형의 (3)의 (iii)에 의해 연속 준동형이다. $X \in \operatorname{Lie}(G_1)$이면 $X \in \operatorname{Lie}(G)$이고(리 대수의 (5)의 (i)), 제한한 함수의 $\exp(tX)$에서의 값은 $\varphi(\exp(tX)) = \exp(t\widetilde{X})$이다. (1)의 유일성을 쓴다.

(iii) (i)에 의해 $\operatorname{Lie}(\varphi^{-1}) \circ \operatorname{Lie}(\varphi)$와 $\operatorname{Lie}(\varphi) \circ \operatorname{Lie}(\varphi^{-1})$은 항등함수이다. 따라서 리 대수 준동형 $\operatorname{Lie}(\varphi)$는 전단사이고 그 역함수는 $\operatorname{Lie}(\varphi^{-1})$이다.
:::

## 예시와 반례

:::example[행렬식에서 대각합이 나온다]
$G = GL_n(F)$이고 $\varphi(A) = (\det A)$이면 법칙의 (4)에 의해 $\det \exp(tX) = \exp(t\operatorname{tr} X)$입니다. 따라서 $\operatorname{Lie}(\varphi)X = (\operatorname{tr} X)$입니다. (2)의 괄호의 식은 $\operatorname{tr}(XY - YX) = 0$이라는 말이 됩니다.
:::

:::example[전치의 역행렬]
$\varphi(A) = (A^T)^{-1}$은 $GL_n(\mathbb{R})$에서 자기 자신으로 가는 연속 준동형입니다. $\exp(tX)^T = \exp(tX^T)$이므로 $\varphi(\exp(tX)) = \exp(-tX^T)$이고 $\operatorname{Lie}(\varphi)X = -X^T$입니다. $\varphi(A) = A$인 $A$ 전체는 직교군이고, $\operatorname{Lie}(\varphi)X = X$인 $X$ 전체는 반대칭행렬 전체입니다. $\varphi$를 $\operatorname{O}(n)$으로 제한하면 항등함수이고, (5)의 (ii)대로 $\operatorname{Lie}(\varphi)$도 $\mathfrak{so}(n)$에서 항등함수입니다.
:::

:::counterexample[복소수배를 지키지 않는 경우]
$\varphi(A) = \overline{A}$는 $GL_1(\mathbb{C})$에서 자기 자신으로 가는 연속 준동형이고 $\operatorname{Lie}(\varphi)X = \overline{X}$입니다. $\operatorname{Lie}(GL_1(\mathbb{C})) = M_{1 \times 1}(\mathbb{C})$는 복소수배에도 닫혀 있지만, $X = (1)$이면 $\operatorname{Lie}(\varphi)(iX) = (-i)$이고 $i\operatorname{Lie}(\varphi)X = (i)$입니다. (2)가 말하는 것은 $\mathbb{R}$-선형까지입니다.
:::

:::counterexample[합을 지키지 않는 규칙]
$\varphi(\exp(X)) = \exp(\operatorname{Lie}(\varphi)X)$와 (2)에서 $\varphi(\exp(X + Y))$가 $\varphi(\exp(X))\varphi(\exp(Y))$와 같다고 읽으면 안 됩니다. $\varphi$가 $GL_2(\mathbb{R})$의 항등함수이고 $X = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $Y = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$이면 $\exp(X)\exp(Y) = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$이고 $\exp(Y)\exp(X) = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$이므로, 둘이 모두 $\exp(X + Y)$일 수는 없습니다. 합을 얻는 데 극한이 필요한 까닭입니다.
:::

## 확인 질문

:::check[(4)에서 $L$이 $\mathbb{R}$-선형이라는 가정을 빼도 되는가?]
뺄 수 없습니다. $G = H = \operatorname{SO}(2)$이고 $\varphi$가 자명한 준동형이라 합시다. $R = \begin{pmatrix} 0 & -2\pi \\ 2\pi & 0 \end{pmatrix}$이면 $\exp(R) = I_2$이므로, 모든 $X$에서 값이 $R$인 함수 $L$도 $\varphi(\exp(X)) = \exp(L(X))$를 만족하지만 $\operatorname{Lie}(\varphi)$는 모든 값이 $O$입니다. (1)이 "모든 실수 $t$에서"를 요구하는 까닭이기도 합니다.
:::

:::check[$\varphi(z) = (z^3)$인 $\varphi : \operatorname{U}(1) \to \operatorname{U}(1)$의 $\operatorname{Lie}(\varphi)$는 무엇인가?]
$z$는 $1 \times 1$ 행렬 $(z)$를 줄여 쓴 것입니다. $\operatorname{Lie}(\operatorname{U}(1)) = \{(iy) : y \in \mathbb{R}\}$이고 $\varphi(\exp(t(iy))) = (\exp(3ity))$이므로 $\operatorname{Lie}(\varphi)(iy) = (3iy)$입니다. $\operatorname{Lie}(\varphi)$는 전단사이지만 $\varphi$는 단사가 아닙니다. $\exp(2\pi i/3)$의 세제곱이 $1$이기 때문입니다.
:::
