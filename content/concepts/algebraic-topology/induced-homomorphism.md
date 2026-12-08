---
title: 연속사상이 유도하는 준동형
title_en: Homomorphism Induced by a Continuous Map
aliases: [유도 준동형, 유도된 준동형, f_*, induced homomorphism, induced map on fundamental groups, functoriality of the fundamental group]
kind: theorem
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 연속사상 f 는 [γ] 를 [f∘γ] 로 보내는 준동형 f_* 를 π₁(X, x₀) 에서 π₁(Y, f(x₀)) 로 유도한다는 정리. 합성에는 합성이, 항등사상에는 항등함수가 대응하고, 위상동형사상은 동형사상을 유도하며, 상수사상은 자명한 준동형을 유도하고, 밑점 바꾸기와 바꿔 쓸 수 있다.
requires: [set, function, function-composition, injective-surjective-bijective, inverse-function, bijective-iff-inverse-is-a-function, group, group-homomorphism, group-isomorphism, topological-space, continuous-map, composition-of-continuous-maps, subspace-and-continuity, homeomorphism, continuous-path, path-homotopy, homotopy-is-an-equivalence-relation, groupoid-laws-for-paths, fundamental-group, change-of-base-point, circle-from-interval, complex-conjugate, modulus-of-complex-number, continuity-of-complex-operations, complex-exponential-function]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 The fundamental group 소절, f_* 의 정의 (content/homotopy.tex:236–244), Theorem (245–252)과 그 증명 (253–274); Theorem fundamental-group-of-spheres 의 n ≥ 2 증명 첫 문단 (homotopy.tex:297); exercises.tex 의 Set #4, 연습문제 4.7 (149)"
    checked: original
    note: "f_* 의 정의 f_*([γ]) = [f ∘ γ] (homotopy.tex:236–244)는 이 항목과 같다. 출처 Theorem(245–252)의 (i), (ii), (iii)은 이 항목의 (1)과 (2), (3), (4)이다. 출처는 (ii)의 항등사상 부분을 'obvious' 라고만 하고(271), (iii)은 (ii)에서 (f^{-1})_* 가 양쪽 역이 된다는 것으로 보인다(273). 이 항목의 증명도 같은 길이다. (5)는 출처 연습문제 4.7(exercises.tex:149)의 f_* ∘ α̂ = (f ∘ α)^ ∘ f_* 를 이 항목의 기호로 쓴 것이다. 출처의 Sⁿ 증명(homotopy.tex:297)은 Sⁿ − {p} 안의 닫힌 경로가 거기서 영호모토픽이므로 포함함수와 합성해 Sⁿ 에서도 영호모토픽이라고 하고, 예시 '원을 평면에 넣는 포함함수' 는 기본군의 원소가 하나뿐인 공간으로 가는 포함함수라는 점에서 같은 발상이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "함자성 문단 (cc.tex:330–345, p. 3), Proposition 1.3 (cc.tex:352–358, p. 3), Definition 1.4 뒤의 f_* 문단 (cc.tex:381–385, p. 3), Proposition 1.6 과 그 뒤 문단 (cc.tex:387–400, p. 3), Corollary 3.5 와 증명 (cc.tex:1100–1108, p. 9), Theorem 3.6 의 증명 (1) (cc.tex:1119–1122, p. 9), Corollary 1.14 (2) (cc.tex:549–550, p. 4)"
    checked: original
    note: "출처는 밑점을 지키는 사상 f : (X, x₀) → (Y, y₀) 이 [u] 를 [fu] 로 보내는 준동형 π(f) = f_* 를 유도한다고 하고(cc.tex:381–385), Proposition 1.6 에서 π₁ 이 밑점이 있는 공간의 호모토피 범주에서 군의 범주로 가는 함자라고 진술한다. 그 뒤 문단(394–400)은 이것이 항등사상과 합성의 등식, 곧 이 항목의 (3)을 뜻한다고 풀어 쓰고, 밑점이 있는 호모토피 동치가 동형사상을 유도한다고 적는다. 이 항목은 범주와 함자라는 말을 쓰지 않는다. 출처 Corollary 3.5 는 z 를 zⁿ 으로 보내는 사상 p_n 이 π₁(S¹, 1) 에서 [ω] 를 [ω]ⁿ 으로 보내는 준동형을 유도한다고 하고, 예시 '켤레가 유도하는 준동형' 은 𝕋 위에서 z 의 켤레가 z⁻¹ 이므로 지수가 −1 인 거듭제곱 사상을 다루고 [e₀] 가 [e₀]⁻¹ 로 간다는 같은 꼴의 결론을 얻는다. 출처 Theorem 3.6 의 증명 (1)은 포함함수 S¹ → D² 가 유도하는 i_* 가 π₁(D²) = 0 으로 가므로 단사가 아니라고 하고, 예시 '원을 평면에 넣는 포함함수' 는 D² 대신 ℂ 로 같은 대상을 다룬다. (6)은 출처 Corollary 1.14 (2)(영호모토픽인 사상은 자명한 준동형을 유도한다)에서 사상이 상수함수인 경우이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
연속 경로와 이은 연속 경로 $\gamma \ast \delta$, 거꾸로 가는 연속 경로 $\gamma^-$는 [[continuous-path]]의 것이고, 경로류 $[\gamma]$는 [[path-homotopy]]의 것이며, 경로류의 곱은 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 것이다. 기본군 $\pi_1(X, x_0)$은 [[fundamental-group]]의 것이고, 밑점 바꾸기 사상 $\beta_\alpha$는 [[change-of-base-point]]의 것이다. 준동형, 항등함수 $i_G$, 자명한 준동형은 [[group-homomorphism|군 준동형]]의 것이고, 동형사상은 [[group-isomorphism|군 동형사상]]의 것이며, 위상동형사상은 [[homeomorphism]]의 것이다. 아래에서 $X$, $Y$, $Z$는 위상공간이다.

**유도 준동형.** $f : X \to Y$가 연속이고 $x_0 \in X$라 하자. $x_0$에서의 닫힌 연속 경로 $\gamma$에 대하여
$$
f_*([\gamma]) = [f \circ \gamma]
$$
로 정한 함수 $f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0))$을 $f$가 (밑점 $x_0$에서) **유도하는 준동형**(induced homomorphism)이라 한다. 아래 (1)이 이 식이 함수를 정한다는 것을 말한다. 밑점을 밝혀야 할 때는 "$x_0$에서의 $f_*$"라 한다.

**기호에 관하여.** 강의 '르베그 적분과 측도론'은 항목 '측도의 예'에서 $f_*\mu$를 $f$에 의한 $\mu$의 상측도로 쓴다. 이 강의의 $f_*$는 그것과 다른 것이고, 기본군의 원소에만 쓴다. 강의 '군론 2'의 항목 '몫군을 거치는 준동형'에서 준동형 $\varphi$가 몫군 $G/N$에 "유도하는 준동형"도 이것과 다른 것이다.

다음이 성립한다. $f : X \to Y$는 연속이고 $x_0 \in X$이다.

1. (잘 정의된다) $a \in \pi_1(X, x_0)$이면 $a$의 원소 $\gamma$를 어떻게 골라도 $[f \circ \gamma]$는 같고, 그것은 $\pi_1(Y, f(x_0))$의 원소이다.
2. (준동형) $f_*$는 군 $\pi_1(X, x_0)$에서 군 $\pi_1(Y, f(x_0))$으로의 준동형이다. 곧 $a, b \in \pi_1(X, x_0)$이면 $f_*(ab) = f_*(a)\,f_*(b)$이다.
3. (합성과 항등사상) $g : Y \to Z$가 연속이면 $(g \circ f)_* = g_* \circ f_*$이다. 여기서 $g_*$는 $f(x_0)$에서의 것이다. 또 항등함수 $i_X : X \to X$에 대하여 $(i_X)_*$는 $\pi_1(X, x_0)$ 위의 항등함수이다.
4. (위상동형사상) $f$가 위상동형사상이면 $f_*$는 동형사상이고, 그 역함수는 $f(x_0)$에서의 $(f^{-1})_* : \pi_1(Y, f(x_0)) \to \pi_1(X, x_0)$이다. 따라서 $\pi_1(X, x_0) \cong \pi_1(Y, f(x_0))$이다.
5. (밑점 바꾸기와 바꿔 쓰기) $\alpha$가 $x_0$에서 $x_1$로 가는 $X$의 연속 경로이면 $f \circ \alpha$는 $f(x_0)$에서 $f(x_1)$로 가는 $Y$의 연속 경로이고, $x_0$에서의 $f_*$와 $x_1$에서의 $f_*$에 대하여
   $$
   f_* \circ \beta_\alpha = \beta_{f \circ \alpha} \circ f_*
   $$
   이다. 두 변은 $\pi_1(X, x_0)$에서 $\pi_1(Y, f(x_1))$로 가는 함수이다.
6. (상수사상) $f$가 상수함수, 곧 모든 $x \in X$에서 $f(x) = y_0$인 $y_0 \in Y$가 있으면 $f_*$는 자명한 준동형이다. 곧 모든 $a \in \pi_1(X, x_0)$에서 $f_*(a)$는 $y_0$의 상수 연속 경로의 경로류이다.
:::

:::english
Paths, concatenation $\gamma \ast \delta$ and reverse paths $\gamma^-$ are as in the entry on paths in a topological space, path classes $[\gamma]$ as in the entry on path homotopies, and products of path classes as in the entry on the groupoid laws. The fundamental group $\pi_1(X, x_0)$ is as in the entry on the fundamental group and the change-of-base-point map $\beta_\alpha$ as in the entry on change of base point. Homomorphisms, identity functions $i_G$ and trivial homomorphisms are as in the entry on group homomorphisms, isomorphisms as in the entry on group isomorphisms, and homeomorphisms as in the entry on homeomorphisms. Let $X$, $Y$, $Z$ be topological spaces.

**Induced homomorphism.** Let $f : X \to Y$ be continuous and $x_0 \in X$. The function $f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0))$ defined, for loops $\gamma$ based at $x_0$, by
$$
f_*([\gamma]) = [f \circ \gamma]
$$
is called the **homomorphism induced by $f$** (at the base point $x_0$). Item (1) below says that this formula defines a function. When the base point must be named, we say "$f_*$ at $x_0$".

**On the symbol.** The course on Lebesgue integration writes $f_*\mu$ for the image measure of $\mu$ under $f$ in the entry on examples of measures. The $f_*$ of this course is a different thing and is applied only to elements of fundamental groups. The homomorphism "induced" on a quotient group $G/N$ by a homomorphism $\varphi$, in the entry on homomorphisms through a quotient of the course Group Theory 2, is also a different thing.

The following hold, where $f : X \to Y$ is continuous and $x_0 \in X$.

1. (Well defined) If $a \in \pi_1(X, x_0)$, then $[f \circ \gamma]$ is the same for every choice of $\gamma \in a$, and it is an element of $\pi_1(Y, f(x_0))$.
2. (Homomorphism) $f_*$ is a homomorphism from $\pi_1(X, x_0)$ to $\pi_1(Y, f(x_0))$; that is, $f_*(ab) = f_*(a)\,f_*(b)$ for $a, b \in \pi_1(X, x_0)$.
3. (Composition and identity) If $g : Y \to Z$ is continuous, then $(g \circ f)_* = g_* \circ f_*$, where $g_*$ is taken at $f(x_0)$. Also $(i_X)_*$ is the identity function of $\pi_1(X, x_0)$, where $i_X : X \to X$ is the identity function.
4. (Homeomorphisms) If $f$ is a homeomorphism, then $f_*$ is an isomorphism whose inverse function is $(f^{-1})_* : \pi_1(Y, f(x_0)) \to \pi_1(X, x_0)$ taken at $f(x_0)$. Hence $\pi_1(X, x_0) \cong \pi_1(Y, f(x_0))$.
5. (Commuting with change of base point) If $\alpha$ is a path in $X$ from $x_0$ to $x_1$, then $f \circ \alpha$ is a path in $Y$ from $f(x_0)$ to $f(x_1)$, and with $f_*$ taken at $x_0$ and at $x_1$,
   $$
   f_* \circ \beta_\alpha = \beta_{f \circ \alpha} \circ f_*.
   $$
   Both sides are functions from $\pi_1(X, x_0)$ to $\pi_1(Y, f(x_1))$.
6. (Constant maps) If $f$ is constant, i.e. there is $y_0 \in Y$ with $f(x) = y_0$ for all $x \in X$, then $f_*$ is the trivial homomorphism; that is, $f_*(a)$ is the path class of the constant path at $y_0$ for every $a \in \pi_1(X, x_0)$.
:::

## 직관

연속사상 $f$는 $X$의 점을 $Y$의 점으로 옮기므로, $X$의 닫힌 연속 경로를 따라 움직이는 점을 $f$로 옮기면 $Y$의 닫힌 연속 경로가 됩니다. $f_*$는 이것을 경로류에서 한 것입니다. 경로 호모토피로 움직인 닫힌 연속 경로를 옮기면 옮긴 것도 경로 호모토피로 움직이므로 경로류가 경로류로 옮겨지고, 이어서 돈 것을 옮기면 옮긴 것들을 이어서 돈 것이므로 곱이 곱으로 옮겨집니다.

(3)과 (4)가 기본군을 위상공간을 구별하는 도구로 만듭니다. $f : X \to Y$가 위상동형사상이면 $\pi_1(X, x_0) \cong \pi_1(Y, f(x_0))$이므로, $Y$의 어느 점에서의 기본군도 $\pi_1(X, x_0)$과 동형이 아니면 $X$와 $Y$는 위상동형이 아닙니다. 반대로 기본군이 동형이라고 위상동형이라는 결론은 나오지 않습니다. 예컨대 $\mathbb{R}$과 한 점 공간은 기본군이 모두 원소가 하나뿐이지만, 한 점 공간과 $\mathbb{R}$ 사이에는 전단사조차 없습니다.

$f$가 단사여도 $f_*$는 자명한 준동형일 수 있습니다. 원 $\mathbb{T}$를 평면 $\mathbb{C}$에 넣는 포함함수는 단사이지만, 아래 예시처럼 그것이 유도하는 준동형은 자명한 준동형입니다. 원을 한 바퀴 도는 닫힌 연속 경로가 평면 안에서는 한 점으로 줄어들기 때문입니다. 이 호모토피는 원 밖의 점을 지나므로, 원 안에서도 줄어드는지는 이것으로 알 수 없습니다.

## 증명

:::idea
[[groupoid-laws-for-paths|군양 법칙]]의 (6)이 경로류를 연속함수로 옮기는 것이 잘 정의되고 곱을 지킨다는 것을 이미 말한다. 나머지는 함수의 합성 $(g \circ f) \circ \gamma = g \circ (f \circ \gamma)$와 밑점 바꾸기 사상의 식을 대입해 계산하는 것이다.
:::

:::proof
아래에서 "경로 (4)"처럼 쓴 것은 [[continuous-path]]의 번호이고, "군양 (6)의 (i)"은 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의, "기본군 (1)"은 [[fundamental-group]]의, "밑점 (1)"은 [[change-of-base-point]]의 번호이다.

**(1).** $a \in \pi_1(X, x_0)$이고 $\gamma \in a$라 하자. 기본군 (1)에 의해 $\gamma$는 $x_0$에서의 닫힌 연속 경로이고 $a = [\gamma]$이다. 경로 (4)에 의해 $f \circ \gamma$는 $f(x_0)$에서 $f(x_0)$로 가는 $Y$의 연속 경로이므로 $[f \circ \gamma] \in \pi_1(Y, f(x_0))$이다. $\gamma'$도 $a$의 원소이면 $\gamma' \in [\gamma]$이므로 군양 (6)의 (i)에 의해 $[f \circ \gamma'] = [f \circ \gamma]$이다. 따라서 $a$에 $[f \circ \gamma]$를 대응시키는 것은 $\pi_1(X, x_0)$에서 $\pi_1(Y, f(x_0))$으로의 함수이다.

**(2).** $a = [\gamma]$, $b = [\delta]$이고 $\gamma$, $\delta$가 $x_0$에서의 닫힌 연속 경로라 하자. 기본군 (2)에 의해 $ab = [\gamma \ast \delta]$이고, 군양 (6)의 (ii)에 의해
$$
\begin{aligned}
f_*(ab) &= [f \circ (\gamma \ast \delta)] \\
&= [f \circ \gamma][f \circ \delta] \\
&= f_*(a)\,f_*(b)
\end{aligned}
$$
이다. 둘째 줄의 곱은 기본군 (2)에 의해 $\pi_1(Y, f(x_0))$의 곱이다.

**(3).** [[composition-of-continuous-maps|연속함수의 합성]]에 의해 $g \circ f$는 연속이므로 $(g \circ f)_* : \pi_1(X, x_0) \to \pi_1(Z, g(f(x_0)))$이 있고, $g_*$는 $\pi_1(Y, f(x_0))$에서 $\pi_1(Z, g(f(x_0)))$으로 가므로 두 함수는 정의역과 공역이 같다. $a = [\gamma] \in \pi_1(X, x_0)$이면 [[function-composition|함수의 합성]]의 결합 법칙 $(g \circ f) \circ \gamma = g \circ (f \circ \gamma)$에 의해
$$
\begin{aligned}
(g \circ f)_*(a) &= [g \circ (f \circ \gamma)] \\
&= g_*([f \circ \gamma]) = g_*(f_*(a))
\end{aligned}
$$
이다. $i_X$는 [[continuous-map]]의 (1)에 의해 연속이고, $i_X \circ \gamma = \gamma$이므로 $(i_X)_*([\gamma]) = [\gamma]$이다.

**(4).** $f$가 위상동형사상이면 역함수 $f^{-1} : Y \to X$는 연속이고 $f^{-1}(f(x_0)) = x_0$이므로, $f(x_0)$에서의 $(f^{-1})_*$는 $\pi_1(Y, f(x_0))$에서 $\pi_1(X, x_0)$으로 간다. [[inverse-function|역함수]]에 의해 $f^{-1} \circ f = i_X$이고 $f \circ f^{-1} = i_Y$이므로 (3)에 의해
$$
\begin{aligned}
(f^{-1})_* \circ f_* &= (i_X)_*, \\
f_* \circ (f^{-1})_* &= (i_Y)_*
\end{aligned}
$$
이고, 이 둘은 각각 $\pi_1(X, x_0)$, $\pi_1(Y, f(x_0))$ 위의 항등함수이다. 따라서 $f_*(a) = f_*(a')$이면 $a = (f^{-1})_*(f_*(a)) = (f^{-1})_*(f_*(a')) = a'$이므로 $f_*$는 단사이고, $b \in \pi_1(Y, f(x_0))$이면 $b = f_*((f^{-1})_*(b))$이므로 전사이다. (2)와 함께 $f_*$는 동형사상이다. 역관계 $f_*^{-1}$은 [[bijective-iff-inverse-is-a-function|전단사일 조건]]에 의해 함수이고, $f_*((f^{-1})_*(b)) = b$이므로 $f_*^{-1}(b) = (f^{-1})_*(b)$이다.

**(5).** 경로 (4)에 의해 $f \circ \alpha$는 $f(x_0)$에서 $f(x_1)$로 가는 연속 경로이고, $f \circ \alpha^- = (f \circ \alpha)^-$이다. $\gamma$가 $x_0$에서의 닫힌 연속 경로이면 밑점 (1)에 의해 $\beta_\alpha([\gamma]) = [(\alpha^- \ast \gamma) \ast \alpha]$이고, 경로 (4)를 두 번 쓰면
$$
\begin{aligned}
&f \circ \bigl((\alpha^- \ast \gamma) \ast \alpha\bigr) \\
&= \bigl((f \circ \alpha)^- \ast (f \circ \gamma)\bigr) \\
&\qquad \ast (f \circ \alpha)
\end{aligned}
$$
이다. 따라서 다시 밑점 (1)을 $f \circ \alpha$와 $f \circ \gamma$에 쓰면
$$
\begin{aligned}
f_*(\beta_\alpha([\gamma])) &= [f \circ ((\alpha^- \ast \gamma) \ast \alpha)] \\
&= \beta_{f \circ \alpha}([f \circ \gamma]) \\
&= \beta_{f \circ \alpha}(f_*([\gamma]))
\end{aligned}
$$
이다.

**(6).** $c$를 $y_0$의 상수 연속 경로라 하자. $f(x_0) = y_0$이다. $\gamma$가 $x_0$에서의 닫힌 연속 경로이면 모든 $s$에서 $(f \circ \gamma)(s) = y_0$이므로 $f \circ \gamma = c$이고 $f_*([\gamma]) = [c]$이다. [[fundamental-group]]의 (3)에 의해 $[c]$는 $\pi_1(Y, y_0)$의 항등원이므로 $f_*$는 자명한 준동형이다.
:::

## 예시와 반례

:::example[원을 평면에 넣는 포함함수]
$\mathbb{T}$는 [[circle-from-interval]]의 원이고, $j : \mathbb{T} \to \mathbb{C}$를 모든 $z \in \mathbb{T}$에서 $j(z) = z$인 포함함수라 하자. [[subspace-and-continuity]]의 (1)의 (i)에 의해 $j$는 연속이고, 단사이다. [[path-homotopy]]의 (2)의 (ii)를 $S = \mathbb{C}$로 쓰면 $1$에서의 $\mathbb{C}$의 닫힌 연속 경로는 모두 $1$의 상수 연속 경로와 경로 호모토픽이므로, [[fundamental-group]]의 (4)에 의해 $\pi_1(\mathbb{C}, 1)$의 원소는 하나뿐이다. 따라서 $j_* : \pi_1(\mathbb{T}, 1) \to \pi_1(\mathbb{C}, 1)$은 자명한 준동형이다. 예컨대 $j_*([e_0]) = [j \circ e_0]$이고, $j \circ e_0$은 $\mathbb{C}$에서 원을 한 바퀴 도는 닫힌 연속 경로이지만 $\mathbb{C}$에서는 $1$의 상수 연속 경로와 경로 호모토픽이다. 경로 호모토피는 $F(s, t) = (1 - t)\,e(s) + t$로 주어지고, $F(0, t) = F(1, t) = 1$이다.
:::

:::example[켤레가 유도하는 준동형]
$\kappa : \mathbb{T} \to \mathbb{T}$를 $\kappa(z) = \overline{z}$로 정하자. [[modulus-of-complex-number]]의 (2)에 의해 $|\overline{z}| = |z|$이므로 $\kappa$의 값은 $\mathbb{T}$에 들고, [[continuity-of-complex-operations]]의 (2)와 [[subspace-and-continuity]]의 (2), (3)의 (i)에 의해 $\kappa$는 연속이다. $\overline{1} = 1$이므로 $\kappa_* : \pi_1(\mathbb{T}, 1) \to \pi_1(\mathbb{T}, 1)$이다. [[complex-exponential-function]]의 (4)에 의해 $s \in [0, 1]$에서
$$
\begin{aligned}
\kappa(e_0(s)) &= \overline{\exp(2\pi i s)} \\
&= \exp(-2\pi i s) = e(-s)
\end{aligned}
$$
이고, [[circle-from-interval]]의 (1)의 (ii)에 의해 $e(-s) = e(1 - s) = e_0^-(s)$이다. 따라서 $\kappa \circ e_0 = e_0^-$이고, [[fundamental-group]]의 (3)에 의해
$$
\kappa_*([e_0]) = [e_0^-] = [e_0]^{-1}
$$
이다. $\kappa \circ \kappa$는 $\mathbb{T}$ 위의 항등함수이므로 (3)에 의해 $\kappa_* \circ \kappa_*$는 항등함수이고, 실제로 $\kappa_*([e_0]^{-1}) = ([e_0]^{-1})^{-1} = [e_0]$이다.
:::

:::counterexample[동형사상을 유도하지만 위상동형사상이 아닌 연속사상]
$X = \{0\}$에 $\mathbb{R}$의 부분공간 위상을 주고 $f : X \to \mathbb{R}$를 $f(0) = 0$인 포함함수라 하자. [[subspace-and-continuity]]의 (1)의 (i)에 의해 $f$는 연속이다. $[0, 1]$에서 $X$로 가는 함수는 $0$의 상수 연속 경로 하나뿐이므로 $\pi_1(X, 0)$의 원소는 하나뿐이고, 예시 '원을 평면에 넣는 포함함수'와 같은 방식으로 [[path-homotopy]]의 (2)의 (ii)를 $S = \mathbb{R}$로 쓰면 $\pi_1(\mathbb{R}, 0)$의 원소도 하나뿐이다. 원소가 하나뿐인 두 군 사이의 함수 $f_*$는 전단사인 준동형이므로 동형사상이다. 그러나 $f$는 전사가 아니므로 위상동형사상이 아니다. 곧 (4)의 역은 성립하지 않는다.
:::

## 확인 질문

:::check[$X$가 한 점 집합 $\{x_0\}$이면 연속사상 $f : X \to Y$가 유도하는 $f_*$는 무엇인가?]
자명한 준동형이다. $f$는 값이 $f(x_0)$ 하나뿐인 상수함수이므로 (6)에 의해 그렇다. 또 $[0, 1]$에서 $\{x_0\}$로 가는 함수는 $x_0$의 상수 연속 경로 하나뿐이므로 $\pi_1(X, x_0)$의 원소는 하나뿐이고, 그 원소는 항등원이어서 [[group-homomorphism|군 준동형]]의 (1)에 의해 $f(x_0)$의 상수 연속 경로의 경로류로 간다.
:::

:::check[$\pi_1(Y, f(x_0))$의 원소가 하나뿐이면 $f_*$에 대해 무엇을 말할 수 있는가?]
$f_*$는 자명한 준동형이다. $f_*$의 값은 모두 $\pi_1(Y, f(x_0))$의 원소이고 그 원소는 항등원 하나뿐이기 때문이다. 이것은 $f$가 상수함수가 아니어도 그렇다. 예시 '원을 평면에 넣는 포함함수'가 그런 경우이다.
:::
