---
title: 𝔰𝔲(2) 와 𝔰𝔬(3)
title_en: The Lie Algebras 𝔰𝔲(2) and 𝔰𝔬(3)
aliases: [su(2), so(3), "su(2) 와 so(3) 의 동형", 외적과 회전의 리 대수, isomorphism of su(2) and so(3), cross product Lie algebra]
kind: theorem
field: lie-groups
msc: ["22E15", "17B05"]
level: undergrad
summary: 𝔰𝔲(2) 와 𝔰𝔬(3) 은 모두 외적을 리 괄호로 한 ℝ³ 과 동형이고, 두 겹 준동형이 주는 리 대수 준동형이 그 동형사상이다. 그런데 군 SU(2) 와 SO(3) 은 동형이 아니며, 차원이 같은 𝔰𝔩₂(ℝ) 은 이 리 대수들과 동형이 아니다.
proof: full
requires: [lie-algebra, lie-algebras-of-classical-groups, quaternion, unit-quaternions, rotation-about-an-axis, cross-product, standard-basis, conjugation-by-unit-quaternions, su2-to-so3, lie-algebra-examples, continuous-homomorphism-of-matrix-groups, derivative-of-a-continuous-homomorphism, group-isomorphism]
sources:
  - ref: hall-groups-and-representations
    loc: "3장 Lie Algebras and the Exponential Mapping, 10절 Exercises, 연습문제 9, 10, 11, p.51; 2장 Matrix Lie Groups, 6.1소절 Example: SU(2) and SO(3), p.20; 5장 Basic Representation Theory, 8절 Group Versus Lie Algebra Representations, p.88–89 의 두 기저와 Lemma 5.32, p.90; 10절 Exercises, 연습문제 17, p.99"
    checked: original
    note: "연습문제 9 는 (1)의 E₁, E₂, E₃ 과 외적을 괄호로 한 ℝ³ 과의 동형을, 연습문제 10 은 𝔰𝔲(2) 와 𝔰𝔬(3) 의 동형을 묻고 군 SU(2) 와 SO(3) 은 동형이 아니라고 덧붙인다((4), 반례 '리 대수가 동형이지만 동형이 아닌 두 연결 군'). 연습문제 11 은 𝔰𝔲(2) 와 𝔰𝔩(2; ℝ) 이 동형이 아니라는 것을, 2차원 부분 리 대수가 있는지로 보이라고 한다. 둘째 확인 질문이 그 힌트와 같은 사실이다. 이 항목은 [h, x] = 2x 인 두 원소로 보인다. 출처는 2장의 준동형을 대각합이 0 인 에르미트 행렬의 켤레로 만든다. 5장 8절은 (1)과 같은 두 기저를 E₁, E₂, E₃ 과 F₁, F₂, F₃ 으로 적고 F_i 를 E_i 로 보내는 것이 리 대수의 동형이라고 한다. Lemma 5.32 의 3)은 SU(2) 에서 SO(3) 로 가는 준동형의 미분이 E_i 를 F_i 로 보낸다는 것으로 (3)에 해당하고, 연습문제 17 은 그것을 딸림 표현으로 보이라고 한다."
  - ref: etingof-lie-groups
    loc: "13.1절 The statement of the Poincaré–Birkhoff–Witt theorem, Example 13.10, p.71"
    checked: original
    note: "[x, y] = z, [y, z] = x, [z, x] = y 인 기저를 쓴다. (1)의 식과 같은 꼴이다."
  - ref: krishnaswami-sachdev-quaternions
    loc: "1절 Introduction, 식 (5)와 그 다음 문장, p.3"
    checked: original
    note: "사원수의 곱을 벡터부의 내적과 외적으로 쓴 식이고, (2)의 첫째 식은 이것의 차이다. 다음 문장은 두 사원수가 교환하는 것이 정확히 벡터부의 외적이 0 일 때라는 것으로, 예시 '괄호가 영인 경우' 와 겹친다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathfrak{su}(2)$와 $\mathfrak{so}(3)$은 [[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]], 리 괄호 $[X, Y] = XY - YX$와 $\mathfrak{sl}_2(\mathbb{R})$은 [[lie-algebra|리 대수]]의 것이다. $\mathbb{R}^3$은 [[cross-product|외적]] $v \times w$를 리 괄호로 하는 $\mathbb{R}$ 위의 리 대수로 본다(리 대수의 (4)의 (ii)). 사원수 $\mathbf{i}, \mathbf{j}, \mathbf{k}$와 $\widehat{v}$는 [[quaternion|사원수]], $K_v$는 [[rotation-about-an-axis|축과 각으로 정한 회전]], $e_1, e_2, e_3$은 $\mathbb{R}^3$의 [[standard-basis|표준기저]], $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$은 [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 것이고, $\operatorname{Lie}(\Phi_{\mathrm{rot}})$는 [[derivative-of-a-continuous-homomorphism|연속 준동형이 주는 리 대수 준동형]]의 것이다. 이 항목에서만
$$
\begin{aligned}
&E_1 = \tfrac{1}{2}\mathbf{i}, \quad E_2 = \tfrac{1}{2}\mathbf{j}, \\
&E_3 = \tfrac{1}{2}\mathbf{k}
\end{aligned}
$$
로 쓴다.

1. (괄호의 표) $E_1, E_2, E_3$은 $\mathfrak{su}(2)$의 기저이고, $K_{e_1}, K_{e_2}, K_{e_3}$은 $\mathfrak{so}(3)$의 기저이며
   $$
   \begin{aligned}
   &[E_1, E_2] = E_3, \\
   &[E_2, E_3] = E_1, \\
   &[E_3, E_1] = E_2, \\
   &[K_{e_1}, K_{e_2}] = K_{e_3}, \\
   &[K_{e_2}, K_{e_3}] = K_{e_1}, \\
   &[K_{e_3}, K_{e_1}] = K_{e_2}
   \end{aligned}
   $$
   이다.
2. (외적과의 동형) 모든 $v, w \in \mathbb{R}^3$에서
   $$
   \begin{aligned}
   &\bigl[\tfrac{1}{2}\widehat{v},\ \tfrac{1}{2}\widehat{w}\bigr] = \tfrac{1}{2}(v \times w)^{\wedge}, \\
   &[K_v, K_w] = K_{v \times w}
   \end{aligned}
   $$
   이다. $v$에서의 값이 $\frac{1}{2}\widehat{v}$인 함수 $\mathbb{R}^3 \to \mathfrak{su}(2)$와 $v$에서의 값이 $K_v$인 함수 $\mathbb{R}^3 \to \mathfrak{so}(3)$은 리 대수의 동형사상이다. 따라서 $\mathfrak{su}(2)$와 $\mathfrak{so}(3)$은 리 대수로서 동형이다.
3. (두 겹 준동형) 모든 $v \in \mathbb{R}^3$에서
   $$
   \operatorname{Lie}(\Phi_{\mathrm{rot}})\bigl(\tfrac{1}{2}\widehat{v}\bigr) = K_v
   $$
   이다. 곧 $\operatorname{Lie}(\Phi_{\mathrm{rot}})(\widehat{v}) = 2K_v$이고, $\operatorname{Lie}(\Phi_{\mathrm{rot}})$는 $\mathfrak{su}(2)$에서 $\mathfrak{so}(3)$으로의 리 대수의 동형사상이다.
4. (군은 다르다) 군 $\operatorname{SU}(2)$와 $\operatorname{SO}(3)$은 [[group-isomorphism|동형]]이 아니다. 따라서 [[continuous-homomorphism-of-matrix-groups|행렬군으로서 동형]]도 아니다.
5. ($\mathfrak{sl}_2(\mathbb{R})$과의 비교) $\mathfrak{sl}_2(\mathbb{R})$은 $\mathfrak{su}(2)$, $\mathfrak{so}(3)$과 마찬가지로 $\mathbb{R}$ 위에서 $3$차원이지만, 이 둘과 리 대수로서 동형이 아니다.
:::

:::english
Regard $\mathbb{R}^3$ as a Lie algebra over $\mathbb{R}$ whose bracket is the cross product $v \times w$. Let $\mathbf{i}, \mathbf{j}, \mathbf{k}$ and $\widehat{v}$ be the units and the purely imaginary quaternions, let $K_v$ be the matrix of the cross product with $v$, let $e_1, e_2, e_3$ be the standard basis of $\mathbb{R}^3$, and let $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$ be the conjugation action of unit quaternions. In this entry only, write
$$
\begin{aligned}
&E_1 = \tfrac{1}{2}\mathbf{i}, \quad E_2 = \tfrac{1}{2}\mathbf{j}, \\
&E_3 = \tfrac{1}{2}\mathbf{k}.
\end{aligned}
$$

1. (Table of brackets) $E_1, E_2, E_3$ is a basis of $\mathfrak{su}(2)$, $K_{e_1}, K_{e_2}, K_{e_3}$ is a basis of $\mathfrak{so}(3)$, and
   $$
   \begin{aligned}
   &[E_1, E_2] = E_3, \\
   &[E_2, E_3] = E_1, \\
   &[E_3, E_1] = E_2, \\
   &[K_{e_1}, K_{e_2}] = K_{e_3}, \\
   &[K_{e_2}, K_{e_3}] = K_{e_1}, \\
   &[K_{e_3}, K_{e_1}] = K_{e_2}.
   \end{aligned}
   $$
2. (Isomorphism with the cross product) For all $v, w \in \mathbb{R}^3$,
   $$
   \begin{aligned}
   &\bigl[\tfrac{1}{2}\widehat{v},\ \tfrac{1}{2}\widehat{w}\bigr] = \tfrac{1}{2}(v \times w)^{\wedge}, \\
   &[K_v, K_w] = K_{v \times w}.
   \end{aligned}
   $$
   The function $\mathbb{R}^3 \to \mathfrak{su}(2)$ with value $\frac{1}{2}\widehat{v}$ at $v$ and the function $\mathbb{R}^3 \to \mathfrak{so}(3)$ with value $K_v$ at $v$ are isomorphisms of Lie algebras. Hence $\mathfrak{su}(2)$ and $\mathfrak{so}(3)$ are isomorphic as Lie algebras.
3. (The two-to-one homomorphism) For every $v \in \mathbb{R}^3$,
   $$
   \operatorname{Lie}(\Phi_{\mathrm{rot}})\bigl(\tfrac{1}{2}\widehat{v}\bigr) = K_v.
   $$
   That is, $\operatorname{Lie}(\Phi_{\mathrm{rot}})(\widehat{v}) = 2K_v$, and $\operatorname{Lie}(\Phi_{\mathrm{rot}})$ is an isomorphism of Lie algebras from $\mathfrak{su}(2)$ to $\mathfrak{so}(3)$.
4. (The groups differ) The groups $\operatorname{SU}(2)$ and $\operatorname{SO}(3)$ are not isomorphic. Hence they are not isomorphic as matrix groups either.
5. (Comparison with $\mathfrak{sl}_2(\mathbb{R})$) Like $\mathfrak{su}(2)$ and $\mathfrak{so}(3)$, the Lie algebra $\mathfrak{sl}_2(\mathbb{R})$ is $3$-dimensional over $\mathbb{R}$, but it is not isomorphic to either of them as a Lie algebra.
:::

## 직관

물체를 $x$축 둘레로 조금, $y$축 둘레로 조금 돌린 다음 순서를 바꾸어 되돌리면, 처음 자리에서 $z$축 둘레로 아주 조금 돌아간 자리에 옵니다. 이 어긋남의 방향을 적은 것이 $[K_{e_1}, K_{e_2}] = K_{e_3}$입니다. 두 축에 모두 수직인 방향이 나온다는 점에서 외적과 같고, (2)는 정말로 외적이라고 말합니다.

$\frac{1}{2}$이 붙는 까닭은 각 때문입니다. 단위 사원수 $\cos\varphi\,\mathbf{1} + \sin\varphi\,\widehat{u}$는 공간을 $2\varphi$만큼 돌립니다. 같은 회전에 사원수 쪽은 절반의 속도로 움직이므로, 속도 $\frac{1}{2}\widehat{v}$가 속도 $K_v$에 대응합니다.

(3)과 (4)를 함께 보세요. 두 군은 단위행렬 근처에서 보면 구별되지 않지만 전체로는 다릅니다. 리 대수는 군의 $-I_2$처럼 멀리 떨어진 원소를 보지 못합니다. (5)는 반대쪽의 주의입니다. 차원이 같다는 것만으로 리 대수가 같아지지 않습니다. $\mathbb{R}^3$에서 $h \times x$는 언제나 $x$와 수직이므로, 어떤 $x \ne 0$도 외적으로 자기 자신의 $2$배가 될 수 없습니다. $\mathfrak{sl}_2(\mathbb{R})$에는 그런 원소가 있습니다.

## 증명

:::idea
사원수의 곱의 식에서 벡터부의 차를 읽으면 외적의 $2$배가 나오고, $K_v K_w - K_w K_v$는 외적의 야코비 항등식으로 계산된다. 군이 다르다는 것은 제곱이 항등원인 원소의 개수로, (5)는 $[h, x] = 2x$인 원소로 가른다.
:::

:::hint
$\widehat{v}\,\widehat{w}$와 $\widehat{w}\,\widehat{v}$의 식을 나란히 적고 뺀다. $K_vK_wx$는 외적으로 쓰면 무엇인가?
:::

:::hint
제곱이 항등원이고 항등원이 아닌 원소가 $\operatorname{SU}(2)$에는 몇 개인가? $\operatorname{SO}(3)$에는 그런 회전이 둘 이상 있는가?
:::

:::proof
**(2)의 증명.** [[quaternion|사원수]]의 (4)와 외적의 (1)의 (ii)에 의해
$$
\begin{aligned}
&\widehat{v}\,\widehat{w} - \widehat{w}\,\widehat{v} \\
&\quad = (v \times w)^{\wedge} - (w \times v)^{\wedge} \\
&\quad = 2(v \times w)^{\wedge}
\end{aligned}
$$
이다. $\langle v, w \rangle = \langle w, v \rangle$이므로 스칼라부는 지워진다. 양쪽에 $\frac{1}{4}$을 곱하면 첫째 식이다.

$x \in \mathbb{R}^3$이면 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (1)의 (i)에 의해 $K_vK_wx = v \times (w \times x)$이고 $K_wK_vx = w \times (v \times x)$이다. $\mathbb{R}^3$은 외적으로 리 대수이므로 리 대수의 (1)의 (ii)에 의해 $v \times (w \times x) = (v \times w) \times x + w \times (v \times x)$이다. 따라서 $[K_v, K_w]x = (v \times w) \times x$이고, 모든 $x$에서 이 식을 만족하는 행렬은 $K_{v \times w}$뿐이다.

$v$에서의 값이 $\frac{1}{2}\widehat{v}$인 함수는 $\mathbb{R}$-선형이고, $\widehat{v}$를 정하는 $v$가 하나뿐이므로(사원수의 (1)) 단사이며, $\mathfrak{su}(2) = \{\widehat{v} : v \in \mathbb{R}^3\}$이므로(고전적인 행렬군의 리 대수의 (7)의 (iv)) 전사이다. 위의 식에 의해 괄호를 지킨다. $v$에서의 값이 $K_v$인 함수도 $\mathbb{R}$-선형이고 $\mathfrak{so}(3)$으로의 전단사이며(축과 각으로 정한 회전의 (1)의 (ii), 고전적인 행렬군의 리 대수의 (7)의 (iii)) 괄호를 지킨다. 리 대수의 동형사상의 역함수와 합성은 리 대수의 동형사상이므로(리 대수의 (7)의 (i)) $\mathfrak{su}(2)$와 $\mathfrak{so}(3)$은 리 대수로서 동형이다.

**(1)의 증명.** $E_k = \frac{1}{2}\widehat{e_k}$이다. (2)의 두 동형사상은 $e_1, e_2, e_3$을 각각 $E_1, E_2, E_3$과 $K_{e_1}, K_{e_2}, K_{e_3}$으로 보내므로 뒤의 두 열은 기저이다. 괄호는 (2)와 $e_1 \times e_2 = e_3$, $e_2 \times e_3 = e_1$, $e_3 \times e_1 = e_2$(외적의 (8))에서 나온다.

**(3)의 증명.** $\Phi_{\mathrm{rot}}$는 연속 준동형이다([[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 (5)). $u \in \mathbb{R}^3$이 단위벡터이면 모든 실수 $t$에서 [[lie-algebra-examples|행렬군의 리 대수의 예]]의 (5), [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (1), 행렬군의 리 대수의 예의 (4)에 의해
$$
\begin{aligned}
&\Phi_{\mathrm{rot}}\bigl(\exp(\tfrac{t}{2}\widehat{u})\bigr) \\
&\ = \Phi_{\mathrm{rot}}\bigl(\cos\tfrac{t}{2}\,\mathbf{1} + \sin\tfrac{t}{2}\,\widehat{u}\bigr) \\
&\ = \operatorname{Rot}(u, t) = \exp(tK_u)
\end{aligned}
$$
이다. 따라서 연속 준동형이 주는 리 대수 준동형의 (1)의 유일성에 의해 $\operatorname{Lie}(\Phi_{\mathrm{rot}})(\frac{1}{2}\widehat{u}) = K_u$이다. $v \ne 0$이면 $v = \lVert v \rVert u$인 단위벡터 $u$가 있고, $v = 0$이면 양쪽이 $O$이다. $\operatorname{Lie}(\Phi_{\mathrm{rot}})$, $\widehat{v}$, $K_v$가 모두 실수배를 지키므로 모든 $v$에서 식이 성립한다. 곧 $\operatorname{Lie}(\Phi_{\mathrm{rot}})$는 (2)의 첫째 동형사상의 역함수에 둘째 동형사상을 합성한 것이다.

**(4)의 증명.** 군의 동형사상 $\Psi : \operatorname{SO}(3) \to \operatorname{SU}(2)$가 있다고 하자. $k \in \{1, 2\}$이면 $\operatorname{Rot}(e_k, \pi) \ne I_3$이고 $\operatorname{Rot}(e_k, \pi)^2 = \operatorname{Rot}(e_k, 2\pi) = I_3$이다(축과 각으로 정한 회전의 (5)의 (i), (iii)). $\Psi$는 단사인 준동형이므로 $\Psi(\operatorname{Rot}(e_k, \pi))$는 $\mathbf{1}$이 아니고 제곱이 $\mathbf{1}$이다([[group-isomorphism|군의 동형]]의 (3)의 (v)). $\operatorname{SU}(2)$에서 그런 원소는 $-\mathbf{1}$뿐이므로([[unit-quaternions|단위 사원수와 SU(2)]]의 (3)의 (i)) $\Psi(\operatorname{Rot}(e_1, \pi)) = \Psi(\operatorname{Rot}(e_2, \pi))$이다. 그런데 $\operatorname{Rot}(e_1, \pi)e_1 = e_1$이고 $\operatorname{Rot}(e_2, \pi)e_1 = -e_1$이므로(같은 항목의 (2)) 두 회전은 다르고, 이것은 $\Psi$가 단사라는 것과 어긋난다. 동형은 대칭이므로 $\operatorname{SU}(2)$에서 $\operatorname{SO}(3)$으로의 동형사상도 없다. 행렬군의 동형사상은 군의 동형사상이다.

**(5)의 증명.** 차원은 고전적인 행렬군의 리 대수의 (5)에 있다. 리 대수의 동형사상 $\theta : \mathfrak{sl}_2(\mathbb{R}) \to \mathbb{R}^3$이 있다고 하자. $\mathfrak{sl}_2(\mathbb{R})$의 두 원소
$$
\begin{aligned}
&P = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \\
&Q = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}
\end{aligned}
$$
에서 $PQ = Q$, $QP = -Q$이므로 $[P, Q] = 2Q$이다. $h = \theta(P)$, $x = \theta(Q)$로 두면 $x \ne 0$이고 $h \times x = 2x$이다. 외적의 (3)에 의해 $\langle h \times x, x \rangle = 0$이므로 $2\langle x, x \rangle = 0$이고 $x = 0$이어야 하므로 모순이다. (2)에 의해 $\mathfrak{su}(2)$와 $\mathfrak{so}(3)$은 $\mathbb{R}^3$과 리 대수로서 동형이므로, $\mathfrak{sl}_2(\mathbb{R})$이 둘 가운데 하나와 동형이면 $\mathbb{R}^3$과도 동형이 되어 같은 모순이 나온다.
:::

## 예시와 반례

:::example[두 원소의 괄호를 외적으로 계산하기]
$v = (1, 2, 0)$, $w = (0, 1, 1)$이면 $v \times w = (2, -1, 1)$입니다. 따라서 $[K_v, K_w] = K_{(2, -1, 1)}$이고, $\mathfrak{su}(2)$에서는 $[\mathbf{i} + 2\mathbf{j},\ \mathbf{j} + \mathbf{k}] = 2(2\mathbf{i} - \mathbf{j} + \mathbf{k})$입니다. $\frac{1}{2}$을 붙이지 않은 뒤의 식에는 $2$가 나타납니다.
:::

:::example[괄호가 영인 경우]
$K_v$와 $K_w$가 곱의 순서를 바꾸어도 같은 것은 정확히 $v \times w = 0$일 때, 곧 두 축이 나란하거나 한쪽이 영벡터일 때입니다. $\mathfrak{so}(3)$의 두 원소가 교환하면 두 원소는 하나의 $K_u$의 실수배입니다.
:::

:::counterexample[선형동형이지만 괄호를 지키지 않는 사상]
$v$에서의 값이 $\widehat{v}$인 함수 $\mathbb{R}^3 \to \mathfrak{su}(2)$는 선형동형사상이지만 리 대수 준동형이 아닙니다. $[\widehat{e_1}, \widehat{e_2}] = 2\mathbf{k}$이고 $(e_1 \times e_2)^{\wedge} = \mathbf{k}$이기 때문입니다. 차원이 같은 두 리 대수 사이의 선형동형사상이 괄호까지 지킬 필요는 없습니다.
:::

:::counterexample[리 대수가 동형이지만 동형이 아닌 두 연결 군]
$\operatorname{SU}(2)$와 $\operatorname{SO}(3)$은 둘 다 연결이고 콤팩트이며 리 대수가 동형이지만, (4)에 의해 군으로서도 동형이 아닙니다. 리 대수가 단위행렬 근처의 모양만 알려 준다는 것은 군이 연결이어도 그대로입니다.
:::

## 확인 질문

:::check[$v$에서의 값이 $-K_v$인 함수 $\mathbb{R}^3 \to \mathfrak{so}(3)$은 리 대수 준동형인가?]
아닙니다. $[-K_v, -K_w] = [K_v, K_w] = K_{v \times w}$인데 준동형이려면 $-K_{v \times w}$여야 합니다. $v = e_1$, $w = e_2$이면 $K_{e_3} \ne -K_{e_3}$입니다.
:::

:::check[$\mathfrak{so}(3)$에 차원이 $2$인 부분 리 대수가 있는가?]
없습니다. (2)에 의해 $\mathbb{R}^3$에서 보면 됩니다. $W$가 차원이 $2$인 부분공간이고 $v, w$가 그 기저이면 $v \times w$는 $0$이 아니고 $v$, $w$와 직교하므로 $W$의 모든 원소와 직교합니다. $v \times w \in W$이면 자기 자신과도 직교하여 $v \times w = 0$이 되므로 $v \times w \notin W$입니다.
:::
