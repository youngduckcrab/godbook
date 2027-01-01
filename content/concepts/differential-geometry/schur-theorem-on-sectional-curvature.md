---
title: 단면곡률에 대한 슈어 정리
title_en: "Schur's Theorem on Sectional Curvature"
aliases: ["슈어의 정리 (리만 기하)", "슈어 정리 (단면곡률)", "Schur's theorem (Riemannian geometry)", "Schur's lemma in Riemannian geometry", "pointwise constant sectional curvature"]
kind: theorem
field: differential-geometry
msc: ["53B20", "53C20"]
level: undergrad
summary: "차원이 3 이상인 연결된 리만 다양체에서 점마다 모든 평면의 단면곡률이 서로 같으면, 그 값은 점에도 따르지 않고 다양체 전체에서 일정하다. 비앙키 항등식으로 증명하고, 2차원에서는 성립하지 않는다는 것을 예로 보인다."
requires: [smooth-manifold-in-rn, riemannian-metric, sectional-curvature, locally-constant-function, connected-space, smooth-map-on-a-subset, second-bianchi-identity, orthonormal-basis-exists, derivative-of-a-map-between-manifolds, gauss-and-mean-curvature]
proof: full
sources:
  - ref: bishop-riemannian-geometry
    loc: "6.3 Exterior Covariant Derivatives, Theorem 6.5 (Schur’s Theorem), p.36; 증명 p.37"
    checked: original
    note: "출처는 준리만 계량에서 틀 다발 위의 형식으로 비앙키 항등식과 함께 증명한다. 여기서는 접벡터 셋을 비앙키 항등식에 넣는 계산으로 바꾸었다."
  - ref: chua-riemannian-geometry
    loc: "Sectional curvature 소소절의 끝 (원고 402행)"
    checked: original
    note: "차원이 2보다 크면 값이 점에 따르지 않는다는 말이 있고, 증명은 둘째 비앙키 항등식이 필요하다며 예제 모음으로 미룬다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $m$은 자연수이고 $m \ge 3$이며, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]], $K_g$는 그 [[sectional-curvature|단면곡률]]이다. $\kappa : M \to \mathbb{R}$가 함수이고, 모든 $p \in M$과 $T_pM$의 모든 평면 $\sigma$에서
$$
K_g(\sigma) = \kappa(p)
$$
라 하자. 그러면 다음이 성립한다.

1. $\kappa$는 [[locally-constant-function|국소 상수 함수]]이다.
2. $M$이 [[connected-space|연결공간]]이면 $\kappa$는 상수이다. 곧 실수 $\kappa_0$가 있어 $(M, g)$는 상수곡률 $\kappa_0$를 갖는다.
:::

:::english
Let $m \ge 3$, let $(M, g)$ be a Riemannian manifold of dimension $m$ with sectional curvature $K_g$, and let $\kappa : M \to \mathbb{R}$ be a function with $K_g(\sigma) = \kappa(p)$ for all $p \in M$ and all planes $\sigma$ in $T_pM$. Then the following hold.

1. $\kappa$ is locally constant.
2. If $M$ is connected, $\kappa$ is constant; that is, $(M, g)$ has constant curvature $\kappa_0$ for some real $\kappa_0$.
:::

## 직관

가정은 한 점씩 따로 말합니다. 각 점에서는 어느 쪽을 보아도 똑같이 굽어 있지만, 점이 달라지면 굽은 정도가 달라도 된다고 했습니다. 결론은 그럴 수 없다는 것입니다. 차원이 $3$ 이상이면 모든 방향으로 똑같이 굽었다는 조건이 이웃한 점끼리의 값까지 묶습니다.

묶는 끈은 비앙키 항등식입니다. 세 방향의 변화가 서로 지워져야 하는데, 평면 안의 두 방향과 평면 밖의 한 방향을 넣으면 한쪽 변화를 지워 줄 상대가 없습니다. 그래서 변화가 $0$입니다. 차원이 $2$이면 평면 밖의 방향이 없어서 이 논법이 시작되지 않습니다. 실제로 곡면의 곡률은 점마다 다를 수 있습니다.

## 증명

:::idea
가정에서 리만 곡률은 $\kappa R^0$이다. 이것을 비앙키 항등식에 넣으면 $\kappa$의 미분만 남는다. 정규직교인 세 벡터를 넣어 일차독립인 두 벡터의 일차결합이 $0$이라는 식을 얻는다.
:::

:::hint
먼저 $\kappa$가 매끄러운지 확인하라. 좌표 벡터장 둘이 이루는 평면의 단면곡률로 $\kappa$를 쓸 수 있다.
:::

:::hint
정규직교인 $x$, $v$, $w$를 비앙키 항등식에 넣고 마지막 자리에 $w$를 넣으라.
:::

:::proof
$\psi$가 $M$의 국소 매개화이면 그 상의 모든 점 $q$에서 $\kappa(q) = K_g(\partial_1^\psi(q), \partial_2^\psi(q))$이므로, 단면곡률의 (1)의 (iv)에 의해 $\kappa$는 $\psi$의 상에서 매끄럽다. $M$의 점은 모두 이런 상에 들므로 $\kappa$는 매끄럽다([[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (7)).

단면곡률의 (3)에 의해 모든 $p \in M$과 $v, w, z \in T_pM$에서 $R(v, w)z = \kappa(p)R^0(v, w)z$이고 $R^0(v, w)z = g(w, z)v - g(v, z)w$이다. [[second-bianchi-identity|비앙키 항등식]]의 (3)에서 $\lambda = \kappa$로 놓고 (2)에 넣으면, 모든 $x, v, w, z \in T_pM$에서
$$
\begin{aligned}
&d_p\kappa(x)R^0(v, w)z \\
&\quad + d_p\kappa(v)R^0(w, x)z \\
&\quad + d_p\kappa(w)R^0(x, v)z = 0
\end{aligned}
$$
이다.

$p \in M$이고 $x \in T_pM$이 $|x|_g = 1$이라 하자. $m \ge 3$이므로 $x$, $v$, $w$가 정규직교인 $v, w \in T_pM$이 있다([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (2)). $z = w$를 넣으면
$$
\begin{aligned}
R^0(v, w)w &= v, \\
R^0(w, x)w &= -x, \\
R^0(x, v)w &= 0
\end{aligned}
$$
이므로 $d_p\kappa(x)v - d_p\kappa(v)x = 0$이다. $x$와 $v$는 일차독립이므로 $d_p\kappa(x) = 0$이다. $d_p\kappa$는 선형이고 모든 접벡터는 단위벡터의 실수배이므로 $d_p\kappa = 0$이다.

$p$는 임의의 점이므로, 미분이 모두 $0$인 함수에 대한 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (6)에 의해 $\kappa$는 국소 상수이고 $M$이 연결공간이면 상수이다. $M = \emptyset$이면 아무 실수나 $\kappa_0$로 잡으면 된다.
:::

## 예시와 반례

:::example[상수곡률을 확인하는 일이 쉬워진다]
연결된 $3$차원 리만 다양체가 상수곡률인지 보려면 본래는 모든 점의 모든 평면에서 값을 견주어야 합니다. 이 정리에 의해 점마다 그 점의 평면들끼리 값이 같은지만 보면 됩니다. 점이 다른 평면끼리는 견주지 않아도 됩니다.
:::

:::example[어느 점에서도 돌릴 수 있는 공간]
$p \in M$마다 다음이 성립한다고 합시다. $T_pM$의 어느 두 평면 $\sigma$, $\sigma'$에도 $F(p) = p$이고 $d_pF(\sigma) = \sigma'$인 리만 등거리사상 $F : M \to M$이 있습니다. 그러면 단면곡률의 (4)에 의해 한 점의 모든 평면의 단면곡률이 같습니다. $m \ge 3$이고 $M$이 연결이면 이 정리에 의해 상수곡률입니다. 서로 다른 점을 잇는 등거리사상은 가정하지 않았습니다.
:::

:::counterexample[차원이 2이면 거짓이다]
$m = 2$이면 한 점의 평면이 하나뿐이므로 가정은 늘 성립합니다. 그러나 안장 $\{x \in \mathbb{R}^3 : x_3 = x_1x_2\}$에 유도 계량을 주면 단면곡률은 가우스 곡률과 같고, $(u_1, u_2, u_1u_2)$에서의 값은 $-(1 + u_1^2 + u_2^2)^{-2}$입니다([[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (6)의 (iv)). 원점에서는 $-1$이고 멀어질수록 $0$에 가까워집니다. 안장은 평면과 위상동형이므로 연결입니다.
:::

:::counterexample[연결이 아니면 값이 여럿일 수 있다]
상수곡률이 $1$인 $3$차원 리만 다양체 $M_1$과 상수곡률이 $0$인 $3$차원 리만 다양체 $M_2$가 같은 $\mathbb{R}^N$ 안에서 서로 떨어져 놓여 있으면, $M_1 \cup M_2$도 리만 다양체이고 가정이 성립합니다. 이때 $\kappa$는 국소 상수이지만 상수는 아닙니다. (1)만 남습니다.
:::

## 확인 질문

:::check[증명에서 $m \ge 3$은 어디에 쓰였는가?]
$x$, $v$에 모두 수직인 단위벡터 $w$를 잡는 곳입니다. 비앙키 항등식의 마지막 자리에 이 $w$를 넣어 $d_p\kappa(x)v$를 혼자 남겼습니다. $m = 2$이면 세 자리에 들어갈 벡터가 일차종속이고, 그때 비앙키 항등식은 반대칭에서 나오는 식이라 아무 정보도 주지 않습니다.
:::

:::check[한 점에서만 모든 평면의 단면곡률이 같으면 어떤 결론이 나오는가?]
그 점에서 리만 곡률이 $\kappa R^0$ 꼴이라는 것까지입니다. 이웃한 점에서도 같은 조건이 있어야 $\kappa$를 함수로 보고 미분할 수 있으므로 이 정리는 쓸 수 없습니다.
:::
