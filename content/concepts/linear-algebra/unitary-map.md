---
title: 유니터리 사상
title_en: Unitary Maps
aliases: [유니터리 사상, 유니터리 변환, unitary map, unitary operator, unitary transformation, isometry of complex inner product spaces]
kind: definition
field: linear-algebra
msc: ["15A04", "15B10"]
level: undergrad
summary: 복소 내적공간 사이의 ℂ-선형사상 T 가 모든 x, y 에서 ⟨Tx, Ty⟩ = ⟨x, y⟩ 이면 유니터리 사상이라 한다. 이것은 노름을 보존하는 것과 같고, 유니터리 사상은 단사이며 정규직교 열을 정규직교 열로 보낸다. 유한차원이면 T*∘T = i_V 로 판정하고, 두 공간의 차원이 같을 때 정확히 동형사상이며 그때 역사상은 수반사상이다. 절댓값이 1 인 복소수 c 의 c i_V 는 유니터리 사상이고, 유니터리 사상의 고윳값의 절댓값은 1 이다.
requires: [function, inverse-function, injective-surjective-bijective, complex-field, complex-conjugate, modulus-of-complex-number, vector-space-over-a-field, linear-maps-over-a-field, basis-over-a-field, dimension-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, complex-inner-product-space, standard-complex-inner-product, norm-in-complex-inner-product-space, orthogonality-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, complex-adjoint-map, orthogonal-map]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 6절 Isometries and unitary operators. Unitary and orthogonal matrices., 6.1 Main definitions 의 Definition(isometry), Theorem 6.1, p.146–147, Lemma 6.2, Definition(unitary operator), Proposition 6.3, 성질 1–4, pp.147–148; 6.2 Examples 의 셋째 문단, p.148; 6.3 의 Proposition 6.4 의 2 와 그 증명, pp.148–149; 6절 연습문제 6.4, 6.5, p.150. 6장 2절 연습문제 2.1 e), i), p.169"
    checked: original
    note: "출처는 노름을 보존하는 연산자 U : X → Y 를 isometry 라 부르고(p.146), 가역인 isometry 를 unitary operator 라 부른다(p.147). 이 항목의 '유니터리 사상'은 가역을 가정하지 않으므로 출처의 isometry 에 해당하고, 정의는 노름 대신 내적의 보존으로 했다. 출처 Theorem 6.1 이 두 정의가 같다는 것을 극화 항등식으로 보이고, 이 항목의 (1)이 그것이다. 출처의 증명은 극화 항등식을 α = ±1, ±i 에 대한 합으로 쓰고, 이 항목은 네 항을 늘어놓은 꼴로 썼다. (5)는 Lemma 6.2 이고 그 증명의 논법이다. (6)은 Proposition 6.3 과 성질 1, 2 이다. 출처의 Proposition 6.3 의 증명은 왼쪽 가역인 정사각행렬이 가역이라는 것에 기대고, 이 항목은 단사인 선형사상과 차원으로 증명했다. (3)의 앞 문장은 성질 3 의 앞 문장을 직교하는 열과 정규직교 열 일반으로 넓힌 것이고, (6)의 끝 문장은 성질 3 의 뒤 문장이며, (8)의 합성은 성질 4 이다. (3)의 역방향과 (7)은 출처 6.2 의 셋째 문단(p.148)이 두 정규직교 기저를 잇는 사상 U x_k = y_k 가 unitary 라고 좌표로 보이는 것과 같은 발상이다. 출처는 노름 ‖Ux‖² 를 좌표로 계산하고, 이 항목은 내적을 좌표로 계산한다. (10)은 출처 Proposition 6.4 의 2 를 사상에 대해 진술한 것이고, 증명은 출처와 같이 ‖Ux‖ = |λ| ‖x‖ 로 한다. 출처 연습문제 6.4(p.150)는 유니터리 행렬의 곱을, 6.5 a)(p.150)는 X 에서 X 로의 노름을 보존하는 선형사상이 unitary 인지를 묻는다. 6.5 b)는 정규직교 기저의 노름만 보존하는 경우를 묻고, 반례 '기저의 노름만 지키는 사상'은 그 물음에 대한 반례이다. 예시 'ℂ 에서 ℂ² 로 가는 유니터리 사상'은 출처 Proposition 6.3(p.147)의 dim X < dim Y 인 경우의 isometry 이고, 그래서 unitary operator 가 아니다. 6장 연습문제 2.1 e)(p.169)는 unitary operator 의 수반사상이 unitary 인지 묻고, 확인 질문 '$V$가 유한차원일 때 $(i)\\, i_V$의 역사상은 무엇인가?'의 답은 그 한 경우이다. 2.1 i)는 노름을 보존하지만 내적을 보존하지 않는 선형사상이 있는지 묻는다. 반례 '노름은 보존하지만 ℂ-선형이 아닌 켤레'는 2.1 i)의 '선형'이라는 가정이 빠지면 결론이 달라진다는 것을 보인다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(정사각·비정사각 경계의 설명 문장, 결정 밖 번호의 범위). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$, $W$가 [[complex-inner-product-space|복소 내적공간]]이라 하고, 그 항목의 읽는 약속을 따른다. $\mathbb{C}$-선형사상, 핵, 단사, 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이고, $L(V, W)$와 그 연산, 영사상 $o$, $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 직교 $\perp$와 직교하는 열, 정규직교 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], 유한차원과 $\dim_{\mathbb{C}}$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. $T : V \to W$가 $\mathbb{C}$-선형사상이라 하자. $T$가 **유니터리 사상**(unitary map)인 것은 정확히 모든 $x, y \in V$에서
$$
\langle Tx, Ty \rangle = \langle x, y \rangle
$$
일 때이다. 왼쪽은 $W$의 내적이고 오른쪽은 $V$의 내적이다. $V$와 $W$는 유한차원이 아니어도 되고, 같은 공간이 아니어도 되며, $T$가 전사일 필요도 없다. 이 정의는 실내적공간 사이의 [[orthogonal-map|직교사상]]의 정의에서 실내적공간을 복소 내적공간으로 바꾼 것이다.

다음이 성립한다. 아래에서 $T : V \to W$는 $\mathbb{C}$-선형사상이다.

1. (노름으로 쓴 판정) $T$가 유니터리 사상인 것은 정확히 모든 $x \in V$에서 $\lVert Tx \rVert = \lVert x \rVert$일 때이다. $T$가 유니터리 사상이면 모든 $x, y \in V$에서 $\lVert Tx - Ty \rVert = \lVert x - y \rVert$이고, $x \perp y$인 것은 정확히 $Tx \perp Ty$일 때이다.
2. (단사) 유니터리 사상은 단사이다.
3. (정규직교 열) $T$가 유니터리 사상이고 $r \ge 0$이 정수이며 $v_1, \dots, v_r$이 $V$의 직교하는 열(정규직교 열)이면, $Tv_1, \dots, Tv_r$은 $W$의 직교하는 열(정규직교 열)이다. 거꾸로 $V$가 유한차원이고 $n \ge 0$이 정수이며 $b_1, \dots, b_n$이 $V$의 정규직교 기저일 때 $Tb_1, \dots, Tb_n$이 $W$의 정규직교 열이면, $T$는 유니터리 사상이다.
4. (차원) $V$, $W$가 유한차원이고 $T$가 유니터리 사상이면 $\dim_{\mathbb{C}} V \le \dim_{\mathbb{C}} W$이다.
5. (수반사상) $V$, $W$가 유한차원이라 하자. $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]의 것이다. $T$가 유니터리 사상인 것은 정확히 $T^* \circ T = i_V$일 때이다.
6. (차원이 같을 때) $V$, $W$가 유한차원이고 $T$가 유니터리 사상이라 하자. $T$가 동형사상인 것은 정확히 $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W$일 때이다. 이때 $T^{-1} = T^*$이고 $T \circ T^* = i_W$이며, $T^{-1} : W \to V$도 유니터리 사상이다. 또 이때 $b_1, \dots, b_n$이 $V$의 정규직교 기저이면 $Tb_1, \dots, Tb_n$은 $W$의 정규직교 기저이다.
7. (정규직교 기저를 정규직교 기저로) $n \ge 0$이 정수이고 $b_1, \dots, b_n$이 $V$의 정규직교 기저, $c_1, \dots, c_n$이 $W$의 정규직교 기저라 하자. 그러면 모든 $k \in \{1, \dots, n\}$에서 $Sb_k = c_k$인 $\mathbb{C}$-선형사상 $S : V \to W$가 정확히 하나 있고, 이 $S$는 유니터리 사상이며 동형사상이다.
8. (항등사상과 합성) 항등함수 $i_V$는 유니터리 사상이다. $X$가 복소 내적공간이고 $T : V \to W$와 $S : W \to X$가 유니터리 사상이면 합성 $S \circ T : V \to X$도 유니터리 사상이다.
9. (스칼라배) $c$가 복소수이고 $|c|$가 [[modulus-of-complex-number|복소수의 절댓값]]이라 하자. $|c| = 1$이면 $c\, i_V \in L(V, V)$는 유니터리 사상이다. 거꾸로 $V \ne \{0_V\}$이고 $c\, i_V$가 유니터리 사상이면 $|c| = 1$이다.
10. (고윳값) $W = V$이고 $T$가 유니터리 사상이라 하자. 복소수 $\lambda$가 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 뜻에서 ($F = \mathbb{C}$로 둔) $T$의 고윳값이면 $|\lambda| = 1$이다.
:::

:::english
Let $V$ and $W$ be complex inner product spaces, with the reading convention of that entry. $\mathbb{C}$-linear maps, kernels, injectivity and isomorphisms are those of linear maps over a field, and $L(V, W)$ with its operations, the zero map $o$ and $i_V$ are those of matrices and linear maps over a field. The norm is that of complex inner product spaces; orthogonality $\perp$, orthogonal sequences and orthonormal sequences are those of orthogonality in complex inner product spaces; orthonormal bases are those of complex inner product spaces; finite dimension and $\dim_{\mathbb{C}}$ are those of dimension over a field. Let $T : V \to W$ be a $\mathbb{C}$-linear map. $T$ is a **unitary map** exactly when
$$
\langle Tx, Ty \rangle = \langle x, y \rangle
$$
for all $x, y \in V$. The left side is the inner product of $W$ and the right side that of $V$. $V$ and $W$ need not be finite-dimensional, need not be the same space, and $T$ need not be surjective. This definition is the definition of an orthogonal map between real inner product spaces with real inner product spaces replaced by complex inner product spaces.

The following hold, where $T : V \to W$ is a $\mathbb{C}$-linear map.

1. (Criterion by norms) $T$ is a unitary map exactly when $\lVert Tx \rVert = \lVert x \rVert$ for all $x \in V$. If $T$ is a unitary map, then $\lVert Tx - Ty \rVert = \lVert x - y \rVert$ for all $x, y \in V$, and $x \perp y$ exactly when $Tx \perp Ty$.
2. (Injectivity) A unitary map is injective.
3. (Orthonormal sequences) If $T$ is a unitary map, $r \ge 0$ is an integer and $v_1, \dots, v_r$ is an orthogonal (orthonormal) sequence in $V$, then $Tv_1, \dots, Tv_r$ is an orthogonal (orthonormal) sequence in $W$. Conversely, if $V$ is finite-dimensional, $n \ge 0$ is an integer, $b_1, \dots, b_n$ is an orthonormal basis of $V$ and $Tb_1, \dots, Tb_n$ is an orthonormal sequence in $W$, then $T$ is a unitary map.
4. (Dimension) If $V$ and $W$ are finite-dimensional and $T$ is a unitary map, then $\dim_{\mathbb{C}} V \le \dim_{\mathbb{C}} W$.
5. (Adjoint) Let $V$ and $W$ be finite-dimensional, and let $T^*$ be the adjoint between complex inner product spaces. $T$ is a unitary map exactly when $T^* \circ T = i_V$.
6. (Equal dimensions) Let $V$ and $W$ be finite-dimensional and $T$ a unitary map. $T$ is an isomorphism exactly when $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W$. In that case $T^{-1} = T^*$, $T \circ T^* = i_W$, and $T^{-1} : W \to V$ is also a unitary map. Moreover, in that case, if $b_1, \dots, b_n$ is an orthonormal basis of $V$, then $Tb_1, \dots, Tb_n$ is an orthonormal basis of $W$.
7. (Orthonormal bases to orthonormal bases) Let $n \ge 0$ be an integer, $b_1, \dots, b_n$ an orthonormal basis of $V$ and $c_1, \dots, c_n$ an orthonormal basis of $W$. Then there is exactly one $\mathbb{C}$-linear map $S : V \to W$ with $Sb_k = c_k$ for all $k \in \{1, \dots, n\}$, and this $S$ is a unitary map and an isomorphism.
8. (Identity and composition) The identity function $i_V$ is a unitary map. If $X$ is a complex inner product space and $T : V \to W$ and $S : W \to X$ are unitary maps, then the composition $S \circ T : V \to X$ is a unitary map.
9. (Scalar multiples) Let $c$ be a complex number and $|c|$ its modulus. If $|c| = 1$, then $c\, i_V \in L(V, V)$ is a unitary map. Conversely, if $V \ne \{0_V\}$ and $c\, i_V$ is a unitary map, then $|c| = 1$.
10. (Eigenvalues) Let $W = V$ and let $T$ be a unitary map. If a complex number $\lambda$ is an eigenvalue of $T$ in the sense of eigenvalues over a field (with $F = \mathbb{C}$), then $|\lambda| = 1$.
:::

## 직관

유니터리 사상은 길이와 각을 모두 그대로 옮기는 선형사상입니다. 비유하면 종이에 그린 그림을 구기지 않고 다른 책상으로 옮겨 놓는 일입니다. 그림 속 선분의 길이가 그대로인 것이 $\lVert Tx \rVert = \lVert x \rVert$이고, 두 선분이 이루는 관계가 그대로인 것이 $\langle Tx, Ty \rangle = \langle x, y \rangle$입니다. 옮겨 놓은 책상이 더 넓어도 되므로 $T$가 전사일 필요는 없습니다.

실내적공간에서는 극화 항등식 $\langle x, y \rangle = 4^{-1}(\lVert x + y \rVert^2 - \lVert x - y \rVert^2)$이 노름만으로 내적을 되찾으므로, 노름을 보존하는 선형사상은 내적도 보존합니다. 복소 내적공간에서는 같은 식이 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (6)대로 $\operatorname{Re} \langle x, y \rangle$만 되찾고, 허수부를 되찾으려면 $\lVert x + iy \rVert$와 $\lVert x - iy \rVert$가 더 필요합니다. $T$가 $\mathbb{C}$-선형이면 $T(x + iy) = Tx + iTy$이므로 이 두 노름도 보존되고, 그래서 (1)이 성립합니다. 아래 반례는 $\mathbb{C}$-선형이 아닌 함수에서는 노름을 보존해도 내적이 보존되지 않을 수 있다는 것을 보입니다.

$V$, $W$가 유한차원이고 $T$가 유니터리 사상이면 $T^*$는 $T$가 옮긴 벡터를 제자리로 되돌리는 사상입니다((5)의 $T^* \circ T = i_V$). 두 차원이 같을 때만 $T$가 전사이고, 그때 $T^*$가 곧 역사상입니다((6)). 차원이 다르면 $T \circ T^* = i_W$가 성립하지 않습니다(아래 예시).

## 성질의 증명

:::proof
아래에서 "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "노름의 ($n$)"은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], "직교의 ($n$)"은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], "정규직교 기저의 ($n$)"은 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], "선형의 ($n$)"은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], "사상의 ($n$)"은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], "차원의 ($n$)"은 [[dimension-over-a-field|체 위의 차원]]의 번호이다. 복소수끼리의 계산에는 [[complex-field|복소수체]]의 (1)에 의해 체 $\mathbb{C}$의 법칙을 쓰고, 실수끼리의 계산에는 체 $\mathbb{R}$의 법칙을 쓴다.

**(1)의 증명.** $T$가 유니터리 사상이고 $x \in V$라 하자. 노름의 (2)에 의해 $\langle x, x \rangle = \lVert x \rVert^2$이고, 정의에서 $y = x$로 두면 $\langle Tx, Tx \rangle = \langle x, x \rangle = \lVert x \rVert^2$이다. 노름의 (1)에 의해 $0 \le \lVert x \rVert$이므로, $W$에서의 노름의 (2)를 $c = \lVert x \rVert$로 쓰면 $\lVert Tx \rVert = \lVert x \rVert$이다.

거꾸로 모든 $x$에서 $\lVert Tx \rVert = \lVert x \rVert$라 하고 $x, y \in V$라 하자. 선형의 (1)과 선형사상의 정의에 의해
$$
\begin{aligned}
Tx + Ty &= T(x + y), \\
Tx - Ty &= T(x - y), \\
Tx + iTy &= T(x + iy), \\
Tx - iTy &= T(x - iy)
\end{aligned}
$$
이다. $W$에서의 노름의 (6)(극화 항등식)을 $Tx$, $Ty$에 쓰고, 가정을 $x + y$, $x - y$, $x + iy$, $x - iy$에 쓴 뒤 $V$에서의 노름의 (6)을 쓰면
$$
\begin{aligned}
&4 \langle Tx, Ty \rangle \\
&\quad = \lVert T(x + y) \rVert^2 - \lVert T(x - y) \rVert^2 \\
&\qquad + i \lVert T(x + iy) \rVert^2 \\
&\qquad - i \lVert T(x - iy) \rVert^2 \\
&\quad = \lVert x + y \rVert^2 - \lVert x - y \rVert^2 \\
&\qquad + i \lVert x + iy \rVert^2 - i \lVert x - iy \rVert^2 \\
&\quad = 4 \langle x, y \rangle
\end{aligned}
$$
이다. $4 = \iota(4) \ne 0$이므로 양쪽에 $4^{-1}$을 곱하면 $\langle Tx, Ty \rangle = \langle x, y \rangle$이다. 따라서 $T$는 유니터리 사상이다.

$T$가 유니터리 사상이면, 앞 문단의 둘째 등식 $Tx - Ty = T(x - y)$와 앞 문단의 첫 결과를 $x - y$에 쓴 것에 의해 $\lVert Tx - Ty \rVert = \lVert T(x - y) \rVert = \lVert x - y \rVert$이다. 또 정의에 의해 $\langle x, y \rangle = 0$인 것은 정확히 $\langle Tx, Ty \rangle = 0$일 때이고, 직교의 정의에 의해 이것은 $x \perp y$인 것이 정확히 $Tx \perp Ty$일 때라는 뜻이다.

**(2)의 증명.** $T$가 유니터리 사상이고 $Tx = 0_W$라 하자. (1)과 노름의 (1)에 의해 $\lVert x \rVert = \lVert Tx \rVert = \lVert 0_W \rVert = 0$이고, 다시 노름의 (1)에 의해 $x = 0_V$이다. 따라서 $\operatorname{Ker} T = \{0_V\}$이고(선형의 (1)에 의해 $T 0_V = 0_W$이므로 $0_V \in \operatorname{Ker} T$이다), 선형의 (2)에 의해 $T$는 단사이다.

**(3)의 증명.** $T$가 유니터리 사상이고 $v_1, \dots, v_r$이 직교하는 열이라 하자. $i \ne j$이면 $\langle Tv_i, Tv_j \rangle = \langle v_i, v_j \rangle = 0$이므로 $Tv_1, \dots, Tv_r$은 직교하는 열이다. $v_1, \dots, v_r$이 정규직교 열이면 모든 $i$, $j$에서 $\langle Tv_i, Tv_j \rangle = \langle v_i, v_j \rangle$이고, 직교의 정규직교 열의 정의의 "곧" 꼴에 의해 이 값은 $i = j$일 때 $1$, $i \ne j$일 때 $0$이므로, 같은 꼴에 의해 $Tv_1, \dots, Tv_r$은 정규직교 열이다.

거꾸로 $b_1, \dots, b_n$이 $V$의 정규직교 기저이고 $Tb_1, \dots, Tb_n$이 $W$의 정규직교 열이라 하자. 두 열이 모두 정규직교 열이므로 정규직교 열의 정의의 "곧" 꼴에 의해 모든 $j, k \in \{1, \dots, n\}$에서
$$
\langle Tb_j, Tb_k \rangle = \langle b_j, b_k \rangle
$$
이다(두 값은 $j = k$일 때 둘 다 $1$, $j \ne k$일 때 둘 다 $0$이다). $x, y \in V$라 하고 정규직교 기저의 (2)에 의해 $\alpha_k = \langle x, b_k \rangle$, $\beta_k = \langle y, b_k \rangle$로 두면 $x = \sum_{j=1}^{n} \alpha_j b_j$이고 $y = \sum_{k=1}^{n} \beta_k b_k$이다. 선형의 (1)에 의해 $Tx = \sum_{j=1}^{n} \alpha_j Tb_j$이고 $Ty = \sum_{k=1}^{n} \beta_k Tb_k$이다. 내적의 (3)의 (ii)를 $W$와 $V$에서 쓰면
$$
\begin{aligned}
\langle Tx, Ty \rangle &= \sum_{j=1}^{n} \sum_{k=1}^{n} \alpha_j \overline{\beta_k} \langle Tb_j, Tb_k \rangle \\
&= \sum_{j=1}^{n} \sum_{k=1}^{n} \alpha_j \overline{\beta_k} \langle b_j, b_k \rangle \\
&= \langle x, y \rangle
\end{aligned}
$$
이다. $n = 0$이면 세 합은 모두 빈 합 $0$이고 등식은 그대로 성립한다. 따라서 $T$는 유니터리 사상이다.

**(4)의 증명.** $d = \dim_{\mathbb{C}} V$라 하면 차원의 (4)에 의해 길이 $d$인 $V$의 기저 $u_1, \dots, u_d$가 있다. (2)에 의해 $T$는 단사이므로 선형의 (3)에 의해 $Tu_1, \dots, Tu_d$는 $W$의 일차독립인 열이고, 차원의 (5)의 (i)에 의해 $d \le \dim_{\mathbb{C}} W$이다.

**(5)의 증명.** [[complex-adjoint-map|수반사상]]의 (1)에 의해 $T^* \in L(W, V)$이고, 사상의 (2)에 의해 $T^* \circ T \in L(V, V)$이다. 수반사상의 (2)를 $w = Tx$, $v = y$에 쓰면 모든 $x, y \in V$에서
$$
\langle (T^* \circ T) x, y \rangle = \langle Tx, Ty \rangle
$$
이다. $T$가 유니터리 사상이면 이 값은 $\langle x, y \rangle = \langle i_V x, y \rangle$이므로, 내적의 (7)의 셋째 문장(그 항목의 집합 $U$를 $V$로, 두 함수를 $T^* \circ T$와 $i_V$로 둔 것)에 의해 $T^* \circ T = i_V$이다. 거꾸로 $T^* \circ T = i_V$이면 위 등식에 의해 $\langle Tx, Ty \rangle = \langle i_V x, y \rangle = \langle x, y \rangle$이므로 $T$는 유니터리 사상이다.

**(6)의 증명.** $T$가 동형사상이면 선형의 (4)에 의해 $\dim_{\mathbb{C}} W = \dim_{\mathbb{C}} V$이다. 거꾸로 $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W$이면, (2)에 의해 $T$는 단사이므로 선형의 (6)에 의해 $T$는 동형사상이다.

이제 $T$가 동형사상이라 하자. 선형의 (4)에 의해 역함수 $T^{-1} : W \to V$는 선형사상이고, [[inverse-function|역관계와 역함수]]에 의해 $T \circ T^{-1} = i_W$이다. 사상의 (2)의 (iii)(항등사상과의 합성, 합성의 결합법칙)에 의해
$$
\begin{aligned}
T^* &= T^* \circ i_W = T^* \circ (T \circ T^{-1}) \\
&= (T^* \circ T) \circ T^{-1} \\
&= i_V \circ T^{-1} = T^{-1}
\end{aligned}
$$
이다. 따라서 $T \circ T^* = T \circ T^{-1} = i_W$이다. $w, w' \in W$이면 $T$가 유니터리 사상이므로 $\langle T^{-1} w, T^{-1} w' \rangle = \langle T(T^{-1} w), T(T^{-1} w') \rangle = \langle w, w' \rangle$이고, $T^{-1}$은 유니터리 사상이다. 끝으로 $b_1, \dots, b_n$이 $V$의 정규직교 기저이면 정규직교 기저의 (1)에 의해 $n = \dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W$이고, (3)에 의해 $Tb_1, \dots, Tb_n$은 $W$의 길이 $n$인 정규직교 열이므로, 다시 정규직교 기저의 (1)에 의해 $W$의 정규직교 기저이다.

**(7)의 증명.** 정규직교 기저는 기저이므로 차원의 (4)에 의해 $V$와 $W$는 유한차원이고 $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W = n$이다.

$\mathcal{B} = b_1, \dots, b_n$, $\mathcal{C} = c_1, \dots, c_n$이라 쓴다.

*있다.* $n = 0$이면 영사상 $o \in L(V, W)$를 $S$로 둔다(사상의 (1)). 모든 $k \in \{1, \dots, n\}$에서의 조건은 $k$가 없으므로 성립한다. $n \ge 1$이면 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (1)에 의해 두 기저의 좌표 동형사상 $C_{\mathcal{B}} : \mathbb{C}^n \to V$와 $C_{\mathcal{C}} : \mathbb{C}^n \to W$는 동형사상이고 $C_{\mathcal{B}} e_k = b_k$, $C_{\mathcal{C}} e_k = c_k$이다. 선형의 (4)와 (1)에 의해 $S = C_{\mathcal{C}} \circ C_{\mathcal{B}}^{-1}$은 $\mathbb{C}$-선형사상이고, 역함수의 등식 $C_{\mathcal{B}}^{-1} \circ C_{\mathcal{B}} = i_{\mathbb{C}^n}$에 의해 $C_{\mathcal{B}}^{-1}(b_k) = C_{\mathcal{B}}^{-1}(C_{\mathcal{B}} e_k) = e_k$이므로 $Sb_k = C_{\mathcal{C}} e_k = c_k$이다.

*하나뿐이다.* $S$, $S'$이 둘 다 조건을 만족하는 $\mathbb{C}$-선형사상이고 $v \in V$라 하자. 정규직교 기저의 (2)에 의해 $v = \sum_{k=1}^{n} \alpha_k b_k$인 복소수의 열 $\alpha_1, \dots, \alpha_n$이 있고, 선형의 (1)에 의해 $Sv = \sum_{k=1}^{n} \alpha_k Sb_k = \sum_{k=1}^{n} \alpha_k c_k = S'v$이다. 따라서 $S = S'$이다.

*유니터리 동형사상이다.* $Sb_1, \dots, Sb_n$은 $W$의 정규직교 기저 $c_1, \dots, c_n$이므로 정규직교 열이고, (3)의 역방향에 의해 $S$는 유니터리 사상이다($n = 0$이면 빈 열이고 직교의 정의에 의해 빈 열은 정규직교 열이다). $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W$이므로 (6)에 의해 $S$는 동형사상이다.

**(8)의 증명.** 선형의 (1)에 의해 $i_V$는 선형사상이고 $\langle i_V x, i_V y \rangle = \langle x, y \rangle$이다. $T$, $S$가 유니터리 사상이면 선형의 (1)에 의해 $S \circ T$는 선형사상이고, 모든 $x, y \in V$에서 $\langle S(Tx), S(Ty) \rangle = \langle Tx, Ty \rangle = \langle x, y \rangle$이다.

**(9)의 증명.** 사상의 (2)의 (iii)에 의해 $i_V \in L(V, V)$이고, 사상의 (1)과 스칼라배의 정의에 의해 $c\, i_V \in L(V, V)$이며 모든 $x$에서 $(c\, i_V) x = c(i_V x) = c x$이다. 노름의 (3)에 의해 $\lVert c x \rVert = |c| \lVert x \rVert$이다. $|c| = 1$이면 모든 $x$에서 $\lVert (c\, i_V) x \rVert = \lVert x \rVert$이므로 (1)에 의해 $c\, i_V$는 유니터리 사상이다. 거꾸로 $V \ne \{0_V\}$이고 $c\, i_V$가 유니터리 사상이라 하자. $x \ne 0_V$인 $x \in V$를 하나 잡으면 (1)에 의해 $|c| \lVert x \rVert = \lVert cx \rVert = \lVert x \rVert$이고, 노름의 (1)에 의해 $0 < \lVert x \rVert$이므로 양쪽에 실수 $\lVert x \rVert^{-1}$을 곱하면 $|c| = 1$이다.

**(10)의 증명.** $\lambda$에 속하는 $T$의 고유벡터 $v$를 잡으면 $Tv = \lambda v$이고 $v \ne 0_V$이다. (1)과 노름의 (3)에 의해 $\lVert v \rVert = \lVert Tv \rVert = \lVert \lambda v \rVert = |\lambda| \lVert v \rVert$이고, 노름의 (1)에 의해 $0 < \lVert v \rVert$이므로 양쪽에 $\lVert v \rVert^{-1}$을 곱하면 $|\lambda| = 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ 에서 ℂ² 로 가는 유니터리 사상]
[[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (4)의 복소 내적공간 $\mathbb{C}$에서 표준내적을 준 $\mathbb{C}^2$로 가는 함수 $R(z) = (z, 0)$을 생각합니다. $R$은 $\mathbb{C}$-선형이고, 모든 복소수 $z$, $w$에서 $\langle Rz, Rw \rangle = z \overline{w} + 0 \cdot \overline{0} = z \overline{w} = \langle z, w \rangle$이므로 유니터리 사상입니다. $(0, 1)$은 $R$의 상에 속하지 않으므로 $R$은 전사가 아니고, 실제로 $\dim_{\mathbb{C}} \mathbb{C} = 1 < 2 = \dim_{\mathbb{C}} \mathbb{C}^2$입니다((4), (6)).

$R$의 수반사상은 $R^*(u_1, u_2) = u_1$입니다. 모든 $z$와 $u = (u_1, u_2)$에서 $\langle Rz, u \rangle = z \overline{u_1} = \langle z, u_1 \rangle$이기 때문입니다. 따라서 $(R^* \circ R) z = z$로 (5)의 $R^* \circ R = i_{\mathbb{C}}$이 성립하지만, $(R \circ R^*)(0, 1) = (0, 0)$이어서 $R \circ R^* \ne i_{\mathbb{C}^2}$입니다. (6)의 $T \circ T^* = i_W$에는 차원이 같다는 가정이 필요합니다.
:::

:::counterexample[노름은 보존하지만 ℂ-선형이 아닌 켤레]
복소 내적공간 $\mathbb{C}$에서 $f(z) = \overline{z}$인 함수 $f : \mathbb{C} \to \mathbb{C}$는 [[norm-in-complex-inner-product-space|노름]]의 (8)과 [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $\lVert f(z) \rVert = |\overline{z}| = |z| = \lVert z \rVert$로 노름을 보존합니다. 그러나 $\langle f(1), f(i) \rangle = 1 \cdot \overline{-i} = i$이고 $\langle 1, i \rangle = 1 \cdot \overline{i} = -i$이어서 내적은 보존하지 않습니다. 실수부는 둘 다 $0$으로 같고, 허수부만 부호가 바뀝니다. $f(i \cdot 1) = -i$이고 $i f(1) = i$이므로 $f$는 $\mathbb{C}$-선형이 아니고, 그래서 (1)을 쓸 수 없습니다.
:::

:::counterexample[기저의 노름만 지키는 사상]
표준내적을 준 $\mathbb{C}^2$에서 $T(z_1, z_2) = (z_1 + i z_2, 0)$이라 하면 $T$는 $\mathbb{C}$-선형이고, 표준기저에서 $Te_1 = e_1$, $Te_2 = i e_1$이어서 $\lVert Te_1 \rVert = \lVert Te_2 \rVert = 1$입니다. 그러나 $T(1, i) = (1 + i \cdot i, 0) = (0, 0)$이므로 $T$는 단사가 아니고, (2)에 의해 유니터리 사상이 아닙니다. (3)의 역방향에는 기저의 상이 단위벡터일 뿐 아니라 서로 직교한다는 것이 필요합니다. 여기서는 $\langle Te_1, Te_2 \rangle = \langle e_1, ie_1 \rangle = -i \ne 0$입니다.
:::

## 확인 질문

:::check[$V$가 유한차원일 때 $(i)\, i_V$의 역사상은 무엇인가?]
[[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|i| = 1$이므로 (9)에 의해 $(i)\, i_V$는 유니터리 사상이고, 정의역과 공역이 같아 (6)에 의해 동형사상이며 역사상은 수반사상입니다. [[complex-adjoint-map|수반사상]]의 (3)의 (v)에 의해 $((i)\, i_V)^* = \overline{i}\, i_V = (-i)\, i_V$이므로 역사상은 $(-i)\, i_V$입니다. 실제로 모든 $x$에서 $(-i)(ix) = ((-i) i) x = x$입니다.
:::

:::check[$V$, $W$가 유한차원이고 유니터리 사상 $T : V \to W$와 $S : W \to V$가 둘 다 있으면 $T$는 동형사상인가?]
그렇습니다. (4)를 $T$에 쓰면 $\dim_{\mathbb{C}} V \le \dim_{\mathbb{C}} W$이고, $S$에 쓰면 $\dim_{\mathbb{C}} W \le \dim_{\mathbb{C}} V$이므로 두 차원은 같습니다. 따라서 (6)에 의해 $T$와 $S$는 둘 다 동형사상입니다. 그렇다고 $S$가 $T$의 역사상인 것은 아닙니다. 예컨대 $V = W$이고 $T = i_V$, $S = (i)\, i_V$이면 (8)과 (9)에 의해 둘 다 유니터리 사상이지만, $V \ne \{0_V\}$이면 $S \circ T = (i)\, i_V \ne i_V$입니다.
:::
