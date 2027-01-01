---
title: 비앙키 항등식
title_en: "The Second Bianchi Identity"
aliases: ["둘째 비앙키 항등식", "제2 비앙키 항등식", "리만 곡률의 공변미분", "second Bianchi identity", "Bianchi identity", "covariant derivative of the curvature"]
kind: theorem
field: differential-geometry
msc: ["53B20"]
level: undergrad
summary: "리만 곡률 자체의 공변미분을 정의하고, 미분하는 방향과 리만 곡률의 앞 두 자리를 돌려 가며 더하면 영이 된다는 비앙키 항등식을 증명한다. 좌표 벡터장으로 쓰면 미분 연산자 셋의 야코비 항등식이 된다."
requires: [smooth-manifold-in-rn, riemannian-metric, levi-civita-connection, riemann-curvature-tensor, connection-on-a-manifold, lie-bracket-on-a-manifold, sectional-curvature, local-parametrization-of-a-manifold, tangent-vector-field-on-a-manifold]
proof: full
sources:
  - ref: bishop-riemannian-geometry
    loc: "6.3 Exterior Covariant Derivatives, Theorem 6.4 (The Bianchi Identity), p.36"
    checked: original
    note: "출처는 곡률 형식의 외공변미분이 0이라는 꼴로 적고, 벡터장 셋을 돌려 더한 식도 적는다. 증명은 틀 다발 위의 형식으로 하며 여기서는 좌표 벡터장으로 따로 증명한다. (3)은 상수곡률의 식을 미분하는 데 쓰려고 더한 계산이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]], $\nabla$는 그 [[levi-civita-connection|레비치비타 접속]], $R$는 $(M, g)$의 [[riemann-curvature-tensor|리만 곡률]]이다. $\mathfrak{X}(W)$는 [[connection-on-a-manifold|접속]], 함수의 도함수 $X\lambda$는 [[lie-bracket-on-a-manifold|다양체 위의 벡터장의 리 괄호]]의 것이다.

**리만 곡률의 공변미분.** $W$가 $M$의 열린집합이고 $X, Y, Z, V \in \mathfrak{X}(W)$이면
$$
\begin{aligned}
&(\nabla_XR)(Y, Z)V \\
&= \nabla_X\bigl(R(Y, Z)V\bigr) - R(\nabla_XY, Z)V \\
&\quad - R(Y, \nabla_XZ)V - R(Y, Z)\nabla_XV
\end{aligned}
$$
로 정한다. $(\nabla_XR)(Y, Z)V \in \mathfrak{X}(W)$이다.

다음이 성립한다.

1. (점에서의 값) $p \in W$에서 $(\nabla_XR)(Y, Z)V$의 값은 $X(p)$, $Y(p)$, $Z(p)$, $V(p)$로만 정해지고 네 자리 각각에 대하여 선형이다. 그래서 $x, v, w, z \in T_pM$에 대하여 $(\nabla_xR)(v, w)z \in T_pM$으로 쓴다.
2. (비앙키 항등식) 모든 $p \in M$과 $x, v, w, z \in T_pM$에서
   $$
   \begin{aligned}
   &(\nabla_xR)(v, w)z + (\nabla_vR)(w, x)z \\
   &\quad + (\nabla_wR)(x, v)z = 0
   \end{aligned}
   $$
   이다.
3. (함수와 계량으로 적힐 때) $\lambda : M \to \mathbb{R}$가 매끄럽고 모든 $p \in M$과 $v, w, z \in T_pM$에서 $R(v, w)z = \lambda(p)R^0(v, w)z$라 하자. 여기서 $R^0(v, w)z = g(w, z)v - g(v, z)w$는 [[sectional-curvature|단면곡률]]의 것이다. 그러면 모든 $x, v, w, z \in T_pM$에서
   $$
   \begin{aligned}
   &(\nabla_xR)(v, w)z \\
   &\quad = d_p\lambda(x)\,R^0(v, w)z
   \end{aligned}
   $$
   이다. 특히 $(M, g)$가 상수곡률을 가지면 모든 $(\nabla_xR)(v, w)z$는 $0$이다.
:::

:::english
Let $(M, g)$ be a Riemannian manifold of positive dimension $m$ with Levi-Civita connection $\nabla$ and Riemann curvature $R$.

**Covariant derivative of the Riemann curvature.** For $W$ open in $M$ and $X, Y, Z, V \in \mathfrak{X}(W)$ put $(\nabla_XR)(Y, Z)V = \nabla_X(R(Y, Z)V) - R(\nabla_XY, Z)V - R(Y, \nabla_XZ)V - R(Y, Z)\nabla_XV \in \mathfrak{X}(W)$.

1. (Values at points) The value of $(\nabla_XR)(Y, Z)V$ at $p \in W$ depends only on $X(p)$, $Y(p)$, $Z(p)$, $V(p)$ and is linear in each of the four slots. We therefore write $(\nabla_xR)(v, w)z \in T_pM$ for $x, v, w, z \in T_pM$.
2. (**Bianchi identity**) For all $p \in M$ and $x, v, w, z \in T_pM$, $(\nabla_xR)(v, w)z + (\nabla_vR)(w, x)z + (\nabla_wR)(x, v)z = 0$.
3. (Curvature given by a function and the metric) Let $\lambda : M \to \mathbb{R}$ be smooth with $R(v, w)z = \lambda(p)R^0(v, w)z$ for all $p \in M$ and $v, w, z \in T_pM$, where $R^0(v, w)z = g(w, z)v - g(v, z)w$. Then $(\nabla_xR)(v, w)z = d_p\lambda(x)\,R^0(v, w)z$ for all $x, v, w, z \in T_pM$. In particular, if $(M, g)$ has constant curvature, all $(\nabla_xR)(v, w)z$ are $0$.
:::

## 직관

리만 곡률은 점마다 다릅니다. 점을 옮길 때 곡률이 어떻게 변하는지도 미분으로 재어야 합니다. 그런데 $R(Y, Z)V$를 그냥 미분하면 $R$가 변한 것과 $Y$, $Z$, $V$가 변한 것이 섞입니다. 곱의 미분법으로 $Y$, $Z$, $V$의 몫을 빼고 남긴 것이 $(\nabla_XR)(Y, Z)V$입니다.

비앙키 항등식은 곡률이 변하는 데에 제약이 있다는 말입니다. 작은 상자를 떠올려 봅시다. 상자의 여섯 면을 하나씩 돌아 나오는 길을 모두 이으면 모서리마다 오고 가는 길이 한 번씩 있어 서로 지워집니다. 마주 보는 면끼리의 곡률의 차이는 그 방향의 미분이고, 세 방향의 차이를 더하면 $0$이 됩니다. 식으로는 미분 연산자 세 개를 $\nabla_1\nabla_2\nabla_3$처럼 여섯 가지 순서로 이어 쓴 것들이 두 번씩 반대 부호로 나와 지워지는 것입니다.

## 증명

:::idea
좌표 벡터장에서는 $R(\partial_j, \partial_k)V = \nabla_j\nabla_kV - \nabla_k\nabla_jV$이다. 정의의 첫 항과 마지막 항을 돌려 가며 더하면 연산자의 야코비 항등식이 되고, 가운데 두 항은 $\nabla_i\partial_j = \nabla_j\partial_i$와 $R$의 반대칭으로 지워진다.
:::

:::hint
$\nabla_i$, $\nabla_j$, $\nabla_k$를 이어 쓴 열두 항을 적고 같은 순서로 쓴 것끼리 모아 보라.
:::

:::proof
"곡률 (n)"은 [[riemann-curvature-tensor|리만 곡률]], "괄호 (n)"은 [[lie-bracket-on-a-manifold|다양체 위의 벡터장의 리 괄호]]의 번호이다.

**(1).** 네 자리에서 덧셈을 보존하는 것은 바로 보인다. $f : W \to \mathbb{R}$가 매끄럽다고 하자. $X$ 자리에서는 접속이 함수를 밖으로 내보내고 곡률 (1)에 의해 $R$도 그러하므로 $(\nabla_{fX}R)(Y, Z)V = f\,(\nabla_XR)(Y, Z)V$이다. $Y$ 자리에서는
$$
\begin{aligned}
&\nabla_X\bigl(R(fY, Z)V\bigr) \\
&= f\,\nabla_X\bigl(R(Y, Z)V\bigr) \\
&\quad + (Xf)R(Y, Z)V, \\
&R(\nabla_X(fY), Z)V \\
&= f\,R(\nabla_XY, Z)V \\
&\quad + (Xf)R(Y, Z)V
\end{aligned}
$$
이고 나머지 두 항은 $f$가 그대로 나오므로, 빼면 $(Xf)R(Y, Z)V$가 지워진다. $Z$와 $V$ 자리에서도 같다. 곧 네 자리에서 함수가 밖으로 나온다.

$p$를 상에 품고 상이 $W$에 드는 국소 매개화 $\psi$를 잡고([[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (6)), $\psi$의 상에서 네 벡터장을 좌표 벡터장으로 전개하면(괄호 (5)) 값은 계수의 $p$에서의 값을 $(\nabla_{\partial_i}R)(\partial_j, \partial_k)\partial_l$의 $p$에서의 값에 곱해 더한 것이다. 접속과 $R$는 열린집합으로 제한하는 것과 어울리므로 제한해서 계산해도 된다. 따라서 값은 네 벡터의 $p$에서의 값으로만 정해지고 네 자리에서 선형이다. $T_pM$의 벡터는 모두 어떤 매끄러운 벡터장의 값이다([[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 (7)).

**(2).** (1)에 의해 왼쪽은 네 자리에서 선형이므로, $p$를 상에 품는 국소 매개화 $\psi$의 좌표 벡터장 $\partial_i, \partial_j, \partial_k$와 $V = \partial_l$에서 증명하면 된다. $\nabla_i = \nabla_{\partial_i}$로 쓴다. $[\partial_i, \partial_j] = 0$이므로 $R(\partial_j, \partial_k)V = \nabla_j\nabla_kV - \nabla_k\nabla_jV$이고, 비틀림이 없으므로 $\nabla_i\partial_j = \nabla_j\partial_i$이다.

정의의 첫 항과 마지막 항은
$$
\begin{aligned}
&\nabla_i\bigl(R(\partial_j, \partial_k)V\bigr) - R(\partial_j, \partial_k)\nabla_iV \\
&= \nabla_i\nabla_j\nabla_kV - \nabla_i\nabla_k\nabla_jV \\
&\quad - \nabla_j\nabla_k\nabla_iV + \nabla_k\nabla_j\nabla_iV
\end{aligned}
$$
이다. $(i, j, k)$를 $(j, k, i)$, $(k, i, j)$로 돌린 것을 더하자. 첫째 꼴의 세 항 $\nabla_i\nabla_j\nabla_kV$, $\nabla_j\nabla_k\nabla_iV$, $\nabla_k\nabla_i\nabla_jV$는 셋째 꼴의 세 항과 같은 것이 반대 부호로 나온 것이고, 둘째 꼴의 세 항과 넷째 꼴의 세 항도 그렇다. 그러므로 합은 $0$이다.

가운데 두 항의 합은 $-1$을 곱하여
$$
\begin{aligned}
&R(\nabla_i\partial_j, \partial_k)V + R(\partial_j, \nabla_i\partial_k)V \\
&\quad + R(\nabla_j\partial_k, \partial_i)V + R(\partial_k, \nabla_j\partial_i)V \\
&\quad + R(\nabla_k\partial_i, \partial_j)V + R(\partial_i, \nabla_k\partial_j)V
\end{aligned}
$$
이다. 첫째와 넷째 항은 $\nabla_i\partial_j = \nabla_j\partial_i$와 $R(v, w)z = -R(w, v)z$에 의해 합이 $0$이다. 둘째와 다섯째, 셋째와 여섯째도 같은 까닭으로 합이 $0$이다.

**(3).** $W$가 $p$를 품는 열린집합이고 $X, Y, Z, V \in \mathfrak{X}(W)$의 $p$에서의 값이 $x$, $v$, $w$, $z$라 하자. 접속이 $g$와 맞으므로 $W$에서
$$
\begin{aligned}
&\nabla_X\bigl(R^0(Y, Z)V\bigr) \\
&= \nabla_X\bigl(g(Z, V)Y - g(Y, V)Z\bigr) \\
&= g(\nabla_XZ, V)Y + g(Z, \nabla_XV)Y \\
&\quad + g(Z, V)\nabla_XY - g(\nabla_XY, V)Z \\
&\quad - g(Y, \nabla_XV)Z - g(Y, V)\nabla_XZ \\
&= R^0(\nabla_XY, Z)V + R^0(Y, \nabla_XZ)V \\
&\quad + R^0(Y, Z)\nabla_XV
\end{aligned}
$$
이다. 한편
$$
\begin{aligned}
&\nabla_X\bigl(\lambda R^0(Y, Z)V\bigr) \\
&= (X\lambda)R^0(Y, Z)V \\
&\quad + \lambda\nabla_X\bigl(R^0(Y, Z)V\bigr)
\end{aligned}
$$
이므로, $R = \lambda R^0$를 정의에 넣으면 $(\nabla_XR)(Y, Z)V = (X\lambda)R^0(Y, Z)V$이다. $(X\lambda)(p) = d_p\lambda(x)$이다. 상수곡률 $\kappa$이면 단면곡률의 (3)에 의해 $\lambda = \kappa$로 쓸 수 있고 $d_p\lambda = 0$이다.
:::

## 예시와 반례

:::example[곡면에서]
$m = 2$이면 단면곡률의 (5)에 의해 $R = K_gR^0$이므로 (3)에서 $(\nabla_xR)(v, w)z = d_pK_g(x)R^0(v, w)z$입니다. 곡면의 곡률이 변하는 것이 그대로 $\nabla R$입니다. 이때 비앙키 항등식은 $K_g$에 아무 제약도 주지 않습니다. 반대칭만으로 성립하기 때문입니다.
:::

:::example[구면과 직선의 곱]
$M = \mathbb{S}^2 \frown \mathbb{R}^1$에 곱 계량을 주면 상수곡률이 아니지만 $(\nabla_xR)(v, w)z$는 모두 $0$입니다. 좌표로 쓰면 리만 곡률과 접속의 식에 구면 쪽 첨자만 나오고, 구면 쪽은 상수곡률이기 때문입니다. (3)의 마지막 문장의 거꾸로는 성립하지 않습니다.
:::

:::counterexample[그냥 미분하면 점마다 정해지지 않는다]
단위구면에서 $\nabla_X(R(Y, Z)V)$는 $V(p)$가 $0$이어도 $0$이 아닐 수 있습니다. $V = fV_0$이고 $f(p) = 0$이면 $p$에서의 값이 $d_pf(X(p))R(Y, Z)V_0$이기 때문입니다. 정의의 마지막 항 $R(Y, Z)\nabla_XV$를 빼면 이 값이 지워집니다.
:::

:::counterexample[돌려 더하는 자리를 바꾸면 안 된다]
미분하는 방향과 $R$의 앞 두 자리를 돌려야 합니다. 돌리지 않은 한 항은 $0$이 아닐 수 있습니다. 단면곡률이 상수가 아닌 곡면에서 $d_pK_g(x) \ne 0$인 $x$와 일차독립인 $v$, $w$를 잡으면 $(\nabla_xR)(v, w)w = d_pK_g(x)R^0(v, w)w \ne 0$입니다.
:::

## 확인 질문

:::check[$x$, $v$, $w$가 일차종속이면 비앙키 항등식은 무엇을 말하는가?]
아무것도 새로 말하지 않습니다. $x = v$이면 $(\nabla_vR)(v, w)z + (\nabla_vR)(w, v)z + (\nabla_wR)(v, v)z$이고 반대칭만으로 $0$입니다. 선형성에 의해 일차종속인 경우는 모두 이런 경우로 나뉩니다. 그래서 $m \ge 3$이어야 새로운 식입니다.
:::

:::check[$\nabla_X(R(Y, Z)V)$의 식에서 $Y$, $Z$, $V$를 $p$에서 공변미분이 $0$인 벡터장으로 고르면 어떻게 되는가?]
$p$에서 $\nabla_XY = \nabla_XZ = \nabla_XV = 0$이면 $(\nabla_XR)(Y, Z)V$는 $p$에서 $\nabla_X(R(Y, Z)V)$와 같습니다. (1)에 의해 값은 벡터장을 고르는 데 따르지 않으므로 계산할 때 이렇게 골라도 됩니다.
:::
