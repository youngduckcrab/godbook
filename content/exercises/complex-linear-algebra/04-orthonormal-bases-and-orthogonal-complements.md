---
written_by: Claude
status: reviewed
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 3절 Orthogonal projection and Gram-Schmidt orthogonalization, 연습문제 3.11, 3.13 (p.134–135)"
added: 2026-11-30
---

:::exercise[ℂ³ 의 세 벡터로 만드는 정규직교 기저]
표준내적을 준 $\mathbb{C}^3$에서 $x_1 = (1, i, 1)$, $x_2 = (1, 0, 0)$, $x_3 = (0, 0, 1)$이라 하자.

1. $x_1, x_2, x_3$이 일차독립임을 보여라.
2. 이 열에 그람–슈미트 과정을 써서 $v_1, v_2, v_3$과 정규직교 열 $u_1, u_2, u_3$을 구하라.
3. $e_2 = (0, 1, 0)$의 $u_1, u_2, u_3$에 관한 좌표를 구하고, $\lVert e_2 \rVert^2$을 좌표로 계산하여 확인하라.
:::

:::solution
표준내적은 [[standard-complex-inner-product|ℂⁿ 의 표준내적]], 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 그람–슈미트 과정은 [[complex-gram-schmidt-process|그람–슈미트 과정]], 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]]의 것이다. 실수는 복소 내적공간의 읽는 약속대로 $\iota$로 옮겨 읽는다. 켤레는 [[complex-conjugate]]의 (1)로 계산하고 $\overline{i} = -i$이다.

**(1)** $c_1 x_1 + c_2 x_2 + c_3 x_3 = (c_1 + c_2,\ ic_1,\ c_1 + c_3) = 0$이면 둘째 값에서 $ic_1 = 0$이고 $i \ne 0$이므로 $c_1 = 0$, 그러면 첫째와 셋째 값에서 $c_2 = c_3 = 0$이다. 따라서 일차독립이다([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 정의).

**(2)** 그람–슈미트 과정의 (1)의 식을 차례로 쓴다. $v_1 = x_1$이고 표준내적의 (1)에 의해 $\lVert v_1 \rVert^2 = 1 + 1 + 1 = 3$이다.

$\langle x_2, v_1 \rangle = 1 \cdot \overline{1} = 1$이므로 $c_{1,1} = 3^{-1}$이고

$$
\begin{aligned}
v_2 &= (1, 0, 0) - 3^{-1}(1, i, 1) \\
&= 3^{-1}(2, -i, -1)
\end{aligned}
$$

이다. $\lVert (2, -i, -1) \rVert^2 = 4 + 1 + 1 = 6$이므로 노름의 (3)에 의해 $\lVert v_2 \rVert = 3^{-1}\sqrt{6}$이고 $\lVert v_2 \rVert^2 = 6 \cdot 9^{-1} = 2 \cdot 3^{-1}$이다.

$\langle x_3, v_1 \rangle = 1 \cdot \overline{1} = 1$, $\langle x_3, v_2 \rangle = 1 \cdot \overline{(-3^{-1})} = -3^{-1}$이므로 $c_{2,1} = 3^{-1}$, $c_{2,2} = (-3^{-1})(2 \cdot 3^{-1})^{-1} = -2^{-1}$이고

$$
\begin{aligned}
v_3 &= (0, 0, 1) - 3^{-1}(1, i, 1) \\
&\qquad + 2^{-1} \cdot 3^{-1}(2, -i, -1) \\
&= \bigl(0,\ -2^{-1} i,\ 2^{-1}\bigr) \\
&= 2^{-1}(0, -i, 1)
\end{aligned}
$$

이다(성분마다 $-\tfrac13 + \tfrac13 = 0$, $-\tfrac{i}{3} - \tfrac{i}{6} = -\tfrac{i}{2}$, $1 - \tfrac13 - \tfrac16 = \tfrac12$). $\lVert (0, -i, 1) \rVert^2 = 2$이므로 $\lVert v_3 \rVert = 2^{-1}\sqrt{2}$이다. 검산하면 $\langle v_1, v_2 \rangle = 3^{-1}(2 + i \cdot \overline{(-i)} - 1) = 3^{-1}(2 - 1 - 1) = 0$, $\langle v_1, v_3 \rangle = 2^{-1}(i \cdot \overline{(-i)} + 1) = 2^{-1}(-1 + 1) = 0$, $\langle v_2, v_3 \rangle = 6^{-1}((-i)\overline{(-i)} - 1) = 6^{-1}(1 - 1) = 0$이다.

그람–슈미트 과정의 (2)에 의해 $u_k = \lVert v_k \rVert^{-1} v_k$이므로

$$
\begin{aligned}
u_1 &= (\sqrt{3})^{-1}(1, i, 1), \\
u_2 &= (\sqrt{6})^{-1}(2, -i, -1), \\
u_3 &= (\sqrt{2})^{-1}(0, -i, 1)
\end{aligned}
$$

이다(예컨대 $\lVert v_2 \rVert^{-1} \cdot 3^{-1} = 3(\sqrt{6})^{-1} \cdot 3^{-1} = (\sqrt{6})^{-1}$).

**(3)** $u_1, u_2, u_3$은 길이 $3$인 정규직교 열이고 $\dim_{\mathbb{C}} \mathbb{C}^3 = 3$이므로 정규직교 기저의 (1)에 의해 $\mathbb{C}^3$의 정규직교 기저이다. 정규직교 기저의 (2)에 의해 $e_2$의 좌표는 $\langle e_2, u_k \rangle$이고, 표준내적의 (2)에 의해 이것은 $u_k$의 둘째 값의 켤레이다.

$$
\begin{aligned}
\langle e_2, u_1 \rangle &= (\sqrt{3})^{-1}\,\overline{i} = -(\sqrt{3})^{-1} i, \\
\langle e_2, u_2 \rangle &= (\sqrt{6})^{-1}\,\overline{(-i)} = (\sqrt{6})^{-1} i, \\
\langle e_2, u_3 \rangle &= (\sqrt{2})^{-1}\,\overline{(-i)} = (\sqrt{2})^{-1} i
\end{aligned}
$$

정규직교 기저의 (3)에 의해 $\lVert e_2 \rVert^2$은 이 좌표의 절댓값의 제곱의 합 $3^{-1} + 6^{-1} + 2^{-1} = 1$이고, 이것은 노름의 (8)로 직접 구한 $\lVert e_2 \rVert^2 = 1$과 같다.
:::

:::exercise[가중치가 있는 내적에서 선형 함수를 나타내는 벡터]
$\mathbb{C}^2$ 위의 함수 $\langle z, w \rangle' = z_1\overline{w_1} + 4 z_2\overline{w_2}$를 생각하고, $\mathbb{C}$-선형사상 $f : \mathbb{C}^2 \to \mathbb{C}$를 $f(z) = 3z_1 + (2 - i)z_2$로 정하자.

1. $\langle \cdot, \cdot \rangle'$이 복소 내적이고, $e_1$, $2^{-1}e_2$가 이 내적에 관한 정규직교 기저임을 보여라.
2. 이 내적에 관하여 $f$를 나타내는 벡터 $u$를 구하라.
3. 표준내적에 관하여 $f$를 나타내는 벡터를 구하고, 그것이 $\langle \cdot, \cdot \rangle'$에 관해서는 $f$를 나타내지 않음을 보여라.
:::

:::solution
가중치를 곱한 합은 [[complex-inner-product-examples|복소 내적의 예]]의 (1)의 것이고, 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]], 나타내는 벡터는 [[complex-riesz-representation|복소 리스 표현 정리]]의 것이다. 실수는 읽는 약속대로 $\iota$로 옮겨 읽는다.

**(1)** $\langle z, w \rangle'$은 복소 내적의 예의 (1)에서 $c = (1, 4)$로 둔 $\langle z, w \rangle_c$이고, $0 < 1$, $0 < 4$이므로 그 (1)의 (iii)에 의해 복소 내적이다. $b_1 = e_1$, $b_2 = 2^{-1}e_2 = (0, 2^{-1})$로 두면

$$
\begin{aligned}
\langle b_1, b_1 \rangle' &= 1, \\
\langle b_2, b_2 \rangle' &= 4 \cdot 2^{-1} \cdot 2^{-1} = 1, \\
\langle b_1, b_2 \rangle' &= 1 \cdot 0 + 4 \cdot 0 \cdot 2^{-1} = 0
\end{aligned}
$$

이고, 복소 내적의 조건 (i)에 의해 $\langle b_2, b_1 \rangle' = \overline{0} = 0$이다. 따라서 $b_1, b_2$는 길이 $2$인 정규직교 열이고([[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]의 정의), $\dim_{\mathbb{C}} \mathbb{C}^2 = 2$이므로 정규직교 기저의 (1)에 의해 정규직교 기저이다.

**(2)** $\mathbb{C}^2$는 유한차원이므로 리스 표현 정리의 (2)를 쓸 수 있다. $f(b_1) = 3$이고 $f(b_2) = (2 - i)2^{-1}$이므로

$$
\begin{aligned}
u &= \overline{3}\, b_1 + \overline{(2 - i)2^{-1}}\, b_2 \\
&= 3e_1 + (2 + i)2^{-1} \cdot 2^{-1} e_2 \\
&= \bigl(3,\ 4^{-1}(2 + i)\bigr)
\end{aligned}
$$

이다. 검산하면 $\langle z, u \rangle' = 3z_1 + 4z_2 \cdot \overline{4^{-1}(2 + i)} = 3z_1 + (2 - i)z_2 = f(z)$이다.

**(3)** 표준내적에 관하여는 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 정의와 정규직교 기저의 (4)에 의해 $e_1, e_2$가 정규직교 기저이므로, 리스 표현 정리의 (2)에 의해 나타내는 벡터는 $u_0 = \overline{3}\,e_1 + \overline{(2 - i)}\,e_2 = (3, 2 + i)$이다. 그런데 $\langle e_2, u_0 \rangle' = 4 \cdot \overline{2 + i} = 8 - 4i$이고 $f(e_2) = 2 - i$이므로 두 값이 다르다. 따라서 $u_0$은 $\langle \cdot, \cdot \rangle'$에 관해서는 $f$를 나타내지 않는다. 리스 표현 정리의 (1)의 유일성에 의해 $\langle \cdot, \cdot \rangle'$에 관하여 $f$를 나타내는 벡터는 (2)의 $u$뿐이고, $u \ne u_0$이다.
:::

:::exercise[정규직교 기저에 관한 행렬의 성분을 내적으로 쓰기]
$V$가 복소 내적공간이고 $n$이 자연수이며 $\mathcal{B} = b_1, \dots, b_n$이 $V$의 정규직교 기저이고 $T \in L(V, V)$라 하자. $H = [T]_{\mathcal{B}}$로 쓴다.

1. 모든 $j, k \in \{1, \dots, n\}$에서 $h_{j,k} = \langle Tb_k, b_j \rangle$임을 보여라.
2. $H$가 위삼각행렬인 것은 정확히 $j > k$인 모든 $j$, $k$에서 $Tb_k$와 $b_j$가 직교할 때임을 보여라.
3. 모든 $x, y \in V$에서 $\langle Tx, y \rangle = \langle x, Ty \rangle$이면 모든 $j$, $k$에서 $h_{j,k} = \overline{h_{k,j}}$임을 보여라.
:::

:::solution
$[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이고, 직교와 정규직교 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]]의 것이다. 위삼각행렬은 [[matrix-over-a-ring|환 위의 행렬]]의 (4)의 것이다.

**(1)** 기저에 관한 행렬의 (2)에 의해 $Tb_k = \sum_{j=1}^{n} h_{j,k} b_j$이다. $\mathcal{B}$는 정규직교 열이므로 직교하는 열의 (7)의 마지막 문장에 의해 이 표현의 $j$번째 계수는 $h_{j,k} = \langle Tb_k, b_j \rangle$이다.

**(2)** 위삼각행렬의 정의에 의해 $H$가 위삼각행렬인 것은 정확히 $j > k$인 모든 $j$, $k$에서 $h_{j,k} = 0$일 때이고, (1)에 의해 이것은 $\langle Tb_k, b_j \rangle = 0$, 곧 직교의 정의에 의해 $Tb_k \perp b_j$이다.

**(3)** (1)과 가정, 그리고 [[complex-inner-product-space|복소 내적공간]]의 조건 (i)에 의해

$$
\begin{aligned}
h_{j,k} &= \langle Tb_k, b_j \rangle = \langle b_k, Tb_j \rangle \\
&= \overline{\langle Tb_j, b_k \rangle} = \overline{h_{k,j}}
\end{aligned}
$$

이다. 특히 $j = k$이면 $h_{k,k} = \overline{h_{k,k}}$이므로 대각성분은 모두 실수인 복소수이다([[complex-conjugate]]의 (4)).
:::

:::exercise[직교사영을 두 번 하기와 자리 바꾸기]
$V$가 복소 내적공간이고 $E$가 $V$의 유한차원 부분공간이라 하자.

1. $\operatorname{proj}_E \circ \operatorname{proj}_E = \operatorname{proj}_E$임을 보여라.
2. 모든 $v, w \in V$에서 $\langle \operatorname{proj}_E v, w \rangle = \langle v, \operatorname{proj}_E w \rangle$임을 보여라.
3. $\operatorname{proj}_E + \operatorname{proj}_{E^\perp} = i_V$이고 $\operatorname{proj}_E \circ \operatorname{proj}_{E^\perp}$는 영사상임을 보여라.
:::

:::solution
직교사영과 $\operatorname{proj}_E$는 [[complex-orthogonal-projection|복소 내적공간의 직교사영]], 직교 여공간은 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]]의 것이다. [[complex-gram-schmidt-process|그람–슈미트 과정]]의 (8)에 의해 $E$가 유한차원이면 $\operatorname{proj}_E : V \to V$가 정해지고 $\mathbb{C}$-선형사상이다. 직교 여공간의 (6)에 의해 $\operatorname{proj}_{E^\perp}$도 정해지고 $\operatorname{proj}_{E^\perp} v = v - \operatorname{proj}_E v$이다.

**(1)** 직교사영의 (4)의 (ii)에 의해 $\operatorname{proj}_E v \in E$이고, (4)의 (iii)에 의해 $E$의 원소 $x$에서 $\operatorname{proj}_E x = x$이다. 따라서 모든 $v$에서 $\operatorname{proj}_E(\operatorname{proj}_E v) = \operatorname{proj}_E v$이다.

**(2)** 직교 여공간의 (3)에 의해 $v = e + f$, $w = e' + f'$이고 $e = \operatorname{proj}_E v$, $e' = \operatorname{proj}_E w$는 $E$에, $f$, $f'$은 $E^\perp$에 속한다. 직교 여공간의 정의에 의해 $\langle f', e \rangle = 0$이고 $\langle f, e' \rangle = 0$이며, [[complex-inner-product-space|복소 내적공간]]의 조건 (i)에 의해 $\langle e, f' \rangle = \overline{0} = 0$이다. 복소 내적공간의 (1)에 의해

$$
\begin{aligned}
\langle e, w \rangle &= \langle e, e' \rangle + \langle e, f' \rangle = \langle e, e' \rangle, \\
\langle v, e' \rangle &= \langle e, e' \rangle + \langle f, e' \rangle = \langle e, e' \rangle
\end{aligned}
$$

이므로 두 값은 같다.

**(3)** [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 $L(V, V)$의 덧셈의 정의에 의해 $(\operatorname{proj}_E + \operatorname{proj}_{E^\perp})v = \operatorname{proj}_E v + (v - \operatorname{proj}_E v) = v = i_V v$이다. 또 $\operatorname{proj}_E$의 선형성과 (1)에 의해

$$
\begin{aligned}
&\operatorname{proj}_E(\operatorname{proj}_{E^\perp} v) \\
&\quad = \operatorname{proj}_E v - \operatorname{proj}_E(\operatorname{proj}_E v) = 0_V
\end{aligned}
$$

이므로 $\operatorname{proj}_E \circ \operatorname{proj}_{E^\perp}$는 영사상 $o$이다.
:::

:::exercise[합과 교집합의 직교 여공간]
$V$가 유한차원 복소 내적공간이고 $\dim_{\mathbb{C}} V = d$이며, $U$, $W$가 $V$의 부분공간이라 하자.

1. $(U + W)^\perp = U^\perp \cap W^\perp$임을 보여라.
2. $(U \cap W)^\perp = U^\perp + W^\perp$임을 보여라.
3. $\dim_{\mathbb{C}}(U^\perp + W^\perp) = d - \dim_{\mathbb{C}}(U \cap W)$임을 보여라.
:::

:::solution
직교 여공간은 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]], 합과 교집합은 [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 것이다. $V$가 유한차원이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $V$의 모든 부분공간은 유한차원이다.

**(1)** 부분공간의 합의 (2)에 의해 $U \subseteq U + W$이므로 직교 여공간의 (1)에 의해 $(U + W)^\perp \subseteq U^\perp$이고, 같은 이유로 $(U + W)^\perp \subseteq W^\perp$이다. 따라서 $(U + W)^\perp \subseteq U^\perp \cap W^\perp$이다. 거꾸로 $x \in U^\perp \cap W^\perp$이고 $s \in U + W$이면 $s = u + w$인 $u \in U$, $w \in W$가 있고, [[complex-inner-product-space|복소 내적공간]]의 (1)에 의해 $\langle x, s \rangle = \langle x, u \rangle + \langle x, w \rangle = 0 + 0 = 0$이다. 따라서 $x \in (U + W)^\perp$이다.

**(2)** 직교 여공간의 (1)에 의해 $U^\perp$와 $W^\perp$는 부분공간이므로 (1)을 이 둘에 쓰면 $(U^\perp + W^\perp)^\perp = (U^\perp)^\perp \cap (W^\perp)^\perp$이고, 직교 여공간의 (5)에 의해 이것은 $U \cap W$이다. 부분공간의 합의 (2)에 의해 $U^\perp + W^\perp$는 부분공간이고 유한차원이므로, 직교 여공간의 (5)를 이것에 쓰면

$$
\begin{aligned}
U^\perp + W^\perp &= \bigl((U^\perp + W^\perp)^\perp\bigr)^\perp \\
&= (U \cap W)^\perp
\end{aligned}
$$

이다.

**(3)** 부분공간의 교집합의 (1)에 의해 $U \cap W$는 부분공간이므로 직교 여공간의 (4)에 의해 $\dim_{\mathbb{C}}(U \cap W) + \dim_{\mathbb{C}}(U \cap W)^\perp = d$이다. (2)에 의해 $(U \cap W)^\perp = U^\perp + W^\perp$이므로 구하는 등식이 나온다.
:::

:::exercise[직교하지 않는 열로 쓴 사영의 식]
표준내적을 준 $\mathbb{C}^3$에서 $x_1 = (1, 0, 0)$, $x_2 = (1, i, 0)$, $E = \operatorname{span}_{\mathbb{C}}(x_1, x_2)$, $v = (0, 1, 0)$이라 하자.

1. $v \in E$이고 $v$의 $E$로의 직교사영이 $v$ 자신임을 보여라.
2. $w = \sum_{k=1}^{2} \langle v, x_k \rangle \lVert x_k \rVert^{-2} x_k$를 계산하고, $w$가 $v$의 $E$로의 직교사영이 아님을 보여라. [[complex-orthogonal-projection|복소 내적공간의 직교사영]]의 (3)의 어느 가정이 깨져 있는가?
3. $x_1, x_2$에 그람–슈미트 과정을 쓴 $v_1, v_2$로 같은 꼴의 식을 계산하면 $v$가 나옴을 보여라.
:::

:::solution
직교사영은 [[complex-orthogonal-projection|복소 내적공간의 직교사영]], 직교하는 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], 그람–슈미트 과정은 [[complex-gram-schmidt-process|그람–슈미트 과정]]의 것이고, 표준내적은 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 정의로 계산한다.

**(1)** $(-i)(x_2 - x_1) = (-i)(0, i, 0) = (0, 1, 0) = v$이므로 $v$는 $x_1$, $x_2$의 일차결합이고 $v \in E$이다. 직교사영의 (1)에 의해 $v$의 $E$로의 직교사영은 $v$ 자신이다.

**(2)** $\langle v, x_1 \rangle = 0$, $\langle v, x_2 \rangle = 1 \cdot \overline{i} = -i$, $\lVert x_2 \rVert^2 = 1 + 1 = 2$이므로

$$
\begin{aligned}
w &= (-i)2^{-1}(1, i, 0) \\
&= \bigl(-2^{-1}i,\ 2^{-1},\ 0\bigr)
\end{aligned}
$$

이다. $w \ne v$이고 (1)과 직교사영의 (1)의 유일성에 의해 직교사영은 $v$ 하나뿐이므로 $w$는 직교사영이 아니다. 실제로 $v - w = (2^{-1}i, 2^{-1}, 0)$이고 $\langle v - w, x_1 \rangle = 2^{-1}i \ne 0$이어서 $v - w \perp E$도 성립하지 않는다. 깨진 가정은 "$u_1, \dots, u_r$이 직교하는 열"이다. $\langle x_1, x_2 \rangle = 1 \cdot \overline{1} = 1 \ne 0$이므로 $x_1$, $x_2$는 직교하지 않는다.

**(3)** $c_1 x_1 + c_2 x_2 = (c_1 + c_2,\ ic_2,\ 0) = 0$이면 $c_2 = 0$이고 $c_1 = 0$이므로 $x_1, x_2$는 일차독립이다. 그람–슈미트 과정의 (1)에 의해 $v_1 = x_1$이고, $\langle x_2, v_1 \rangle = 1$, $\lVert v_1 \rVert^2 = 1$이므로 $v_2 = x_2 - x_1 = (0, i, 0)$이다. 같은 항목의 (1)에 의해 $\operatorname{span}_{\mathbb{C}}(v_1, v_2) = E$이고 $v_1, v_2$는 영벡터가 아닌 직교하는 열이다. $\langle v, v_1 \rangle = 0$, $\langle v, v_2 \rangle = 1 \cdot \overline{i} = -i$, $\lVert v_2 \rVert^2 = 1$이므로

$$
\begin{aligned}
&\sum_{k=1}^{2} \langle v, v_k \rangle \lVert v_k \rVert^{-2} v_k \\
&\quad = (-i)(0, i, 0) = (0, 1, 0) = v
\end{aligned}
$$

이고, 직교사영의 (3)대로 이것이 $v$의 $E$로의 직교사영이다.
:::
