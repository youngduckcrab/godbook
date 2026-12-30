---
title: 브라우어 차수와 방향의 예
title_en: "Examples of Orientations and Brouwer Degrees"
aliases: ["뫼비우스 띠에는 방향을 줄 수 없다", "콤팩트 초곡면의 방향", "원환면의 법벡터의 차수", "Möbius band is not orientable", "compact hypersurfaces are orientable"]
kind: proposition
field: low-dimensional-topology
msc: ["57R15", "55M25"]
level: undergrad
summary: "가운데 원을 한 바퀴 돌면 기저의 방향이 뒤집힌다는 것으로 뫼비우스 띠에 방향을 줄 수 없음을 보인다. 유클리드 공간의 콤팩트 초곡면에는 늘 방향을 줄 수 있고, 바깥쪽 단위 법벡터가 그 방향을 정한다. 원환면의 바깥쪽 단위 법벡터가 주는 구면으로의 사상은 전사이지만 브라우어 차수가 0 이다."
requires: [oriented-manifold, smooth-manifold-in-rn, compact-space, connected-space, brouwer-degree, jordan-brouwer-separation-theorem, boundary-orientation, unit-sphere-in-rn, preimage-examples, plane-and-complex-plane, smooth-map-on-a-subset, convex-set, continuous-image-of-connected, orientation-of-a-vector-space, components-of-a-manifold, smooth-manifold-examples, sphere-is-simply-connected, product-of-path-connected-spaces]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "§12.2, Proposition 12.2, p. 216; §12.5, p. 218; §14.7, Corollary 14.10 과 §14.8, p. 245"
    checked: original
    note: "Proposition 12.2 는 유클리드 공간의 콤팩트 연결 초곡면이 콤팩트한 부분다양체의 경계라는 것을 말하고, (2)는 이것에서 방향을 얻는다. p. 218 은 정칙값의 역상의 점의 부호를 더한 것이 정수 계수의 차수라고 적는다. (3)은 이 셈을 원환면에서 한 것이다. p. 245 는 방향이 있는 초곡면의 특성수가 가우스 사상의 차수의 두 배이고 S¹ × S¹ 의 특성수가 0 이라고 적으므로, 원환면에서 (3)과 같은 값이 나온다."
  - ref: allcock-shivkumar-differential-topology
    loc: "2.4절 Tubular Neighborhood Theorem 의 첫머리, p. 26"
    checked: original
    note: "뫼비우스 띠의 가운데 곡선을 따라가면 곡선을 가로지르는 선분의 방향이 뒤집힌다고 적는다. (1)의 증명이 쓰는 현상과 같다. 출처에서는 관 근방이 전체로는 곱이 아닐 수 있다는 예이다."
  - ref: petrunin-curves-and-surfaces
    loc: "9 First-order structure, F Normal vector and orientation, 9.12 Observation 과 그 앞뒤, p.88–89, first-order.tex:330–361"
    checked: original
    note: "뫼비우스 띠의 가운데 곡선을 따라 법벡터를 연속으로 고를 수 없으므로 방향을 줄 수 없다고 적고((1)), 공간 안의 경계 없는 고유 곡면은 여집합의 한 성분을 향하는 법벡터를 골라 방향을 줄 수 있다고 적는다((2)의 (i)). 뫼비우스 띠가 그런 곡면에 들 수 없다는 것도 여기서 끌어낸다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
방향을 줄 수 있다는 말과 방향, 연속 단위 법벡터장 $\nu$가 정하는 방향 $o^\nu$는 [[oriented-manifold|방향이 있는 다양체]]의 것이고, 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 콤팩트는 [[compact-space|콤팩트 공간]], 연결은 [[connected-space|연결공간]], 브라우어 차수는 [[brouwer-degree|브라우어 차수]]의 것이다. 다음이 성립한다.

1. (뫼비우스 띠) 실수 $\theta$, $s$에 대하여
   $$
   \begin{aligned}
   \psi(\theta, s) = \Bigl(&\bigl(2 + s\cos\tfrac{\theta}{2}\bigr)\cos\theta, \\
   &\bigl(2 + s\cos\tfrac{\theta}{2}\bigr)\sin\theta, \\
   &s\sin\tfrac{\theta}{2}\Bigr)
   \end{aligned}
   $$
   로 쓰고 $L = \{\psi(\theta, s) : \theta \in \mathbb{R},\ |s| < 1\} \subseteq \mathbb{R}^3$이라 하자. $L$은 연결 $2$차원 다양체이고, $L$에는 방향을 줄 수 없다.
2. (콤팩트 초곡면) $n \ge 2$라 하자.
   - (i) $M \subseteq \mathbb{R}^n$이 콤팩트 $n - 1$차원 다양체이면 $M$에 방향을 줄 수 있다. $M$이 연결일 필요는 없다.
   - (ii) (i)에서 $M$이 공집합이 아니고 연결이라 하고, $D$, $E$, $\nu$를 [[jordan-brouwer-separation-theorem|매끄러운 초곡면의 조르당–브라우어 분리 정리]]의 안쪽 영역, 바깥쪽 영역, 바깥쪽 단위 법벡터의 사상이라 하자. $D \cup M$과 $E \cup M$에 $\mathbb{R}^n$의 표준 방향을 주면, $D \cup M$이 정하는 $M$의 [[boundary-orientation|경계의 방향]]은 $o^\nu$이고 $E \cup M$이 정하는 것은 $-o^\nu$이다.
   - (iii) (ii)에서 $q \in M$이면 $T_qM$과 $T_{\nu(q)}\mathbb{S}^{n-1}$은 $\mathbb{R}^n$의 같은 부분공간이다. $M$에 $o^\nu$를, [[unit-sphere-in-rn|단위구면]] $\mathbb{S}^{n-1}$에 표준 방향을 주면 두 접공간의 방향도 같다. 따라서 $d_q\nu : T_qM \to T_{\nu(q)}\mathbb{S}^{n-1}$을 $T_qM$에서 자기 자신으로 가는 선형사상으로 보면, $q$가 $\nu : M \to \mathbb{S}^{n-1}$의 정칙점인 것은 정확히 $\det d_q\nu \ne 0$일 때이고, 이때 $\operatorname{sgn} d_q\nu$는 $\det d_q\nu$의 부호이다.
3. (원환면의 법벡터) $T = \{x \in \mathbb{R}^3 : (\sqrt{x_1^2 + x_2^2} - 2)^2 + x_3^2 = 1\}$을 [[preimage-examples|정칙값의 역상의 예]]의 (3)의 원환면이라 하자. $T$는 콤팩트 연결 $2$차원 다양체이고, 그 바깥쪽 단위 법벡터의 사상 $\nu : T \to \mathbb{S}^2$는 $a, b \in \mathbb{S}^1$에 대하여
   $$
   \begin{aligned}
   &\nu\bigl((2 + b_1)a_1,\ (2 + b_1)a_2,\ b_2\bigr) \\
   &\quad = (b_1a_1,\ b_1a_2,\ b_2)
   \end{aligned}
   $$
   이다. $T$에 $o^\nu$를, $\mathbb{S}^2$에 표준 방향을 주면, $\nu$는 전사이지만 $\deg \nu = 0$이다.
:::

:::english
1. (Möbius band) Let $\psi(\theta, s)$ be the displayed map and $L = \{\psi(\theta, s) : \theta \in \mathbb{R},\ |s| < 1\} \subseteq \mathbb{R}^3$. Then $L$ is a connected $2$-manifold that is not orientable.
2. (Compact hypersurfaces) Let $n \ge 2$. (i) Every compact $(n-1)$-manifold $M \subseteq \mathbb{R}^n$ is orientable, connected or not. (ii) If $M$ is also nonempty and connected, and $D$, $E$, $\nu$ are its inside, outside and outward unit normal map, then with the standard orientation of $\mathbb{R}^n$ on $D \cup M$ and $E \cup M$ the boundary orientations of $M$ are $o^\nu$ and $-o^\nu$ respectively. (iii) In (ii), $T_qM$ and $T_{\nu(q)}\mathbb{S}^{n-1}$ are the same subspace of $\mathbb{R}^n$, with the same orientation if $M$ carries $o^\nu$ and $\mathbb{S}^{n-1}$ the standard orientation. Hence $q$ is a regular point of $\nu$ exactly when $\det d_q\nu \ne 0$, and then $\operatorname{sgn} d_q\nu$ is the sign of $\det d_q\nu$.
3. (Normal map of a torus) Let $T = \{x \in \mathbb{R}^3 : (\sqrt{x_1^2 + x_2^2} - 2)^2 + x_3^2 = 1\}$. It is a compact connected $2$-manifold, and its outward unit normal map $\nu : T \to \mathbb{S}^2$ sends $((2 + b_1)a_1, (2 + b_1)a_2, b_2)$ to $(b_1a_1, b_1a_2, b_2)$ for $a, b \in \mathbb{S}^1$. With $o^\nu$ on $T$ and the standard orientation on $\mathbb{S}^2$, the map $\nu$ is surjective but $\deg \nu = 0$.
:::

## 직관

뫼비우스 띠의 가운데 원 위에 화살표 두 개를 놓습니다. 하나는 원을 따라가고 하나는 띠의 폭을 따라갑니다. 두 화살표를 띠에 붙인 채 한 바퀴 돌면, 원을 따라가는 화살표는 그대로 돌아오지만 폭을 따라가는 화살표는 뒤집혀 돌아옵니다. 띠에 방향이 있었다면 화살표 두 개는 도는 동안 줄곧 양의 기저이거나 줄곧 음의 기저여야 하므로 이런 일은 일어날 수 없습니다. 외적으로 만든 법벡터가 한 바퀴 뒤에 뒤집힌다는 계산은 [[surface-integral-examples|면적분의 예]]의 (4)에도 있습니다. 여기서는 매개화에 매이지 않고 어떤 방향도 없다는 것을 증명합니다.

콤팩트 초곡면에서는 이런 일이 생기지 않습니다. 안쪽 영역과 바깥쪽 영역이 있으므로 법벡터를 늘 바깥쪽으로 고르면 되고, 그 선택은 연속입니다. 뫼비우스 띠가 콤팩트가 아니라는 것이 중요합니다.

원환면의 바깥쪽 법벡터는 도넛의 바깥 둘레에서 한 번, 구멍 쪽에서 한 번, 같은 방향을 가리킵니다. 바깥 둘레에서는 표면이 볼록하고 구멍 쪽에서는 안장 모양이라, 표면 위를 도는 방향과 법벡터가 구면 위를 도는 방향이 한 번은 맞고 한 번은 반대입니다. 그래서 부호가 지워집니다.

## 증명

:::idea
(1)의 다양체라는 것은 $\psi$를 띠에 수직인 방향으로 한 변수 더 늘려 $\mathbb{R}^3$의 열린집합 사이의 미분동형을 만들어 보인다. 방향이 없다는 것은 가운데 원을 한 바퀴 도는 연속 틀의 양 끝을 견주어 얻는다. (2)는 분리 정리의 $\nu$를 성분마다 쓴다. (3)은 $e_1$의 역상 두 점의 부호를 계산한다.
:::

:::hint
가운데 원 $\psi(\theta, 0)$을 따라 $\psi$를 $\theta$와 $s$로 각각 미분한 두 벡터를 $\theta = 0$과 $\theta = 2\pi$에서 견주어 보라.
:::

:::hint
$b$를 고정하고 $a$만 움직이면 원환면의 점은 반지름이 $2 + b_1$인 원 위를 움직인다. 그동안 $\nu$는 반지름이 $|b_1|$인 원 위를 움직인다. 같은 쪽으로 움직이는가?
:::

:::proof
**(1).** *다양체이다.* 실수 $\theta$, $s$, $\tau$에 대하여
$$
\begin{aligned}
r &= 2 + s\cos\tfrac{\theta}{2} - \tau\sin\tfrac{\theta}{2}, \\
h &= s\sin\tfrac{\theta}{2} + \tau\cos\tfrac{\theta}{2}, \\
\Psi(\theta, s, \tau) &= (r\cos\theta,\ r\sin\theta,\ h)
\end{aligned}
$$
로 두자. $\Psi(\theta, s, 0) = \psi(\theta, s)$이다. $a$가 실수일 때
$$
\begin{aligned}
G_a = \{&(\theta, s, \tau) \in \mathbb{R}^3 : \\
&a < \theta < a + 2\pi, \\
&|s| < 1,\ |\tau| < \tfrac{1}{2}\}
\end{aligned}
$$
는 열린집합이고 $G_a$에서 $r > 2 - 1 - \tfrac{1}{2} > 0$이다.

$\Psi$는 $G_a$에서 단사이다. 실제로 $\Psi(\theta, s, \tau) = (x_1, x_2, x_3)$이면 $r = \sqrt{x_1^2 + x_2^2}$이고, $(\cos\theta, \sin\theta) = r^{-1}(x_1, x_2)$가 $a < \theta < a + 2\pi$인 $\theta$를 하나로 정한다([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (7)). 그러면 $(r - 2, h)$는 $(s, \tau)$를 각 $\tfrac{\theta}{2}$만큼 돌린 것이므로 $(s, \tau)$도 하나로 정해진다. 또 $D\Psi$는 가역이다. $u = (\cos\theta, \sin\theta, 0)$, $u' = (-\sin\theta, \cos\theta, 0)$으로 쓰면 $\Psi$를 $s$와 $\tau$로 편미분한 벡터는
$$
\begin{aligned}
&\cos\tfrac{\theta}{2}\,u + \sin\tfrac{\theta}{2}\,e_3, \\
&-\sin\tfrac{\theta}{2}\,u + \cos\tfrac{\theta}{2}\,e_3
\end{aligned}
$$
이고 이 둘은 $u$와 $e_3$이 생성하는 평면의 기저이다. $\theta$로 편미분한 벡터의 $u'$ 성분은 $r \ne 0$이므로 그 평면에 들지 않는다. 따라서 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (1)의 (iii)에 의해 $W_a = \Psi(G_a)$는 열린집합이고, $\Psi : G_a \to W_a$는 매끄러운 미분동형이다.

$W_a \cap L = \{\Psi(\theta, s, 0) : (\theta, s, 0) \in G_a\}$임을 보이자. $\supseteq$는 분명하다. $\Psi(\theta, s, \tau) = \psi(\theta', s')$이고 $(\theta, s, \tau) \in G_a$, $|s'| < 1$이라 하자. $2 + s'\cos\tfrac{\theta'}{2} > 0$이므로 위에서와 같이 $\theta' = \theta + 2\pi j$인 정수 $j$가 있다. $\cos$과 $\sin$의 $\tfrac{\theta'}{2} = \tfrac{\theta}{2} + \pi j$에서의 값은 $\tfrac{\theta}{2}$에서의 값에 $(-1)^j$을 곱한 것이므로 $\psi(\theta', s') = \Psi(\theta, (-1)^js', 0)$이고, $\Psi$가 $G_a$에서 단사이므로 $\tau = 0$이다. 이제 $\Psi^{-1} : W_a \to G_a$는 $L$을 $2$차원으로 펴는 미분동형이다. $L$의 점 $\psi(\theta_0, s_0)$은 $a = \theta_0 - \pi$로 둔 $W_a$에 들므로 $L$은 $2$차원 다양체이다.

$L$은 볼록집합 $\{(\theta, s) \in \mathbb{R}^2 : |s| < 1\}$의 연속 상이므로 연결이다([[convex-set|볼록집합]]의 (5), [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)).

*방향을 줄 수 없다.* $L$의 방향 $o$가 있다고 하자. $0 \le \theta \le 2\pi$에서 $c(\theta) = \psi(\theta, 0) = (2\cos\theta, 2\sin\theta, 0)$이라 하고
$$
\begin{aligned}
w_1(\theta) &= (-2\sin\theta,\ 2\cos\theta,\ 0), \\
w_2(\theta) &= \bigl(\cos\tfrac{\theta}{2}\cos\theta,\ \cos\tfrac{\theta}{2}\sin\theta, \\
&\qquad \sin\tfrac{\theta}{2}\bigr)
\end{aligned}
$$
로 두자. 두 벡터는 $L$ 안의 곡선 $\psi(\cdot, 0)$과 $\psi(\theta, \cdot)$의 $c(\theta)$에서의 속도이므로 $T_{c(\theta)}L$에 든다. 둘은 영벡터가 아니고 서로 직교하므로 $2$차원 공간 $T_{c(\theta)}L$의 기저이다. 따라서 $(w_1, w_2)$는 $c$를 따르는 연속 틀이고, 방향이 있는 다양체의 (1)의 (ii)에 의해 모든 $\theta \in [0, 2\pi]$에서 $o$의 양의 기저이거나 모든 $\theta$에서 음의 기저이다. 그런데 $c(0) = c(2\pi) = (2, 0, 0)$이고
$$
\begin{aligned}
w_1(0) &= w_1(2\pi) = (0, 2, 0), \\
w_2(0) &= (1, 0, 0), \\
w_2(2\pi) &= (-1, 0, 0)
\end{aligned}
$$
이므로 두 기저는 같은 방향이 아니다([[orientation-of-a-vector-space|벡터공간의 방향]]의 (2)의 (ii)). 모순이다.

**(2).** (ii) $\nu$는 $M$의 연속 단위 법벡터장이다(분리 정리의 (4)). $D \cup M$은 경계가 $M$인 $n$차원 다양체이고(분리 정리의 (3)) $\nu(q)$는 그 바깥쪽 단위 법벡터이므로, 경계의 방향의 (6)에 의해 $D \cup M$이 정하는 방향은 $o^\nu$이다. $E \cup M$의 바깥쪽 단위 법벡터는 $-\nu(q)$이므로 $E \cup M$이 정하는 방향은 $o^{-\nu} = -o^\nu$이다(방향이 있는 다양체의 (6)).

(i) $M$의 연결 성분은 콤팩트 연결 $n - 1$차원 다양체이고 유한 개이다([[components-of-a-manifold|다양체의 연결 성분]]의 (2), (3)). (ii)에 의해 성분마다 방향이 있고, 바깥쪽 단위 법벡터가 정하는 것을 고르면 성분마다 하나씩 정해진다. 방향이 있는 다양체의 (3)의 (iii)에 의해 이것들을 모은 함수는 $M$의 방향이다. $M = \emptyset$이면 보일 것이 없다.

(iii) $T_qM$은 $n - 1$차원이고 $\nu(q)$와 직교하므로 $\nu(q)$와 직교하는 벡터 전체와 같다. $T_{\nu(q)}\mathbb{S}^{n-1}$도 그렇다([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)). $(w_1, \dots, w_{n-1})$이 이 공간의 기저일 때, 이것이 $o^\nu$의 양의 기저인 것과 $\mathbb{S}^{n-1}$의 표준 방향의 양의 기저인 것은 둘 다 정확히 $\det[\nu(q) \; w_1 \; \cdots \; w_{n-1}] > 0$일 때이다(방향이 있는 다양체의 (6), 경계의 방향의 (5)). 자기 자신으로 가는 선형사상이 전사인 것은 정확히 행렬식이 $0$이 아닐 때이고, 부호에 관한 주장은 벡터공간의 방향의 (5)의 (iii)이다.

**(3).** *$T$와 $\nu$.* 정칙값의 역상의 예의 (3)에 의해 $T$는 콤팩트 $2$차원 다양체이고, $a \frown b$에서의 값이 $((2 + b_1)a_1, (2 + b_1)a_2, b_2)$인 매끄러운 미분동형 $\chi : \mathbb{S}^1 \frown \mathbb{S}^1 \to T$가 있다. $\mathbb{S}^1$이 경로연결이므로 $T$는 연결이다([[sphere-is-simply-connected|구면의 단일연결]]의 (1), [[product-of-path-connected-spaces|경로연결 공간의 곱]]). $a = (\cos\alpha, \sin\alpha)$, $b = (\cos\beta, \sin\beta)$로 쓰고
$$
\begin{aligned}
u &= (\cos\alpha, \sin\alpha, 0), \\
u' &= (-\sin\alpha, \cos\alpha, 0), \\
\eta &= \cos\beta\,u + \sin\beta\,e_3, \\
\eta' &= -\sin\beta\,u + \cos\beta\,e_3
\end{aligned}
$$
로 두자. $x = \chi(a \frown b) = 2u + \eta$이고, $\alpha$와 $\beta$를 하나씩 움직인 $T$ 안의 곡선의 속도는 $(2 + \cos\beta)u'$과 $\eta'$이다. $2 + \cos\beta > 0$이므로 $T_xT$는 $u'$과 $\eta'$이 생성하고, $\eta$는 이 둘과 직교하는 단위벡터이다. $\nu(x) = \eta$임을 보이자. 연속함수
$$
\begin{aligned}
g(y) = {}&\bigl(\sqrt{y_1^2 + y_2^2} - 2\bigr)^2 \\
&+ y_3^2 - 1
\end{aligned}
$$
($y \in \mathbb{R}^3$)은 정확히 $T$에서 $0$이므로 연결집합인 바깥쪽 영역 $E$에서 부호가 일정하고, $E$가 유계가 아니고 $\lVert y \rVert$가 충분히 크면 $g(y) > 0$이므로 $E$에서 $g > 0$이다. 작은 $t > 0$에서
$$
\begin{aligned}
&x - t\eta = (2 + (1 - t)\cos\beta)u \\
&\qquad + (1 - t)\sin\beta\,e_3
\end{aligned}
$$
이고 $u$의 계수는 양수이므로 $g(x - t\eta) = (1 - t)^2 - 1 < 0$이다. 따라서 $x - t\eta \notin E$이다. $\nu(x)$는 $\eta$이거나 $-\eta$인데, $\nu(x) = -\eta$라면 분리 정리의 (4)에 의해 작은 $t > 0$에서 $x - t\eta \in E$이므로 모순이다. 곧 $\nu(x) = \eta = (b_1a_1, b_1a_2, b_2)$이다.

*전사이다.* $v \in \mathbb{S}^2$라 하자. $b_1 = \sqrt{v_1^2 + v_2^2}$, $b_2 = v_3$이라 하면 $b \in \mathbb{S}^1$이다. $b_1 > 0$이면 $a = b_1^{-1}(v_1, v_2)$로, $b_1 = 0$이면 $a = e_1$로 두면 $\nu(\chi(a \frown b)) = v$이다.

*부호.* $x$에서 $\alpha$와 $\beta$를 하나씩 움직이면
$$
\begin{aligned}
d_x\nu\bigl((2 + \cos\beta)u'\bigr) &= \cos\beta\,u', \\
d_x\nu(\eta') &= \eta'
\end{aligned}
$$
이다. $u'$과 $\eta'$은 $T_xT$의 기저이므로 $T_xT$의 선형사상으로 본 $d_x\nu$의 행렬식은 $\dfrac{\cos\beta}{2 + \cos\beta}$이다. (2)의 (iii)에 의해 $b_1 = \cos\beta \ne 0$이면 $x$는 정칙점이고 부호는 $b_1$의 부호이다.

$\nu(x) = e_1$이면 $b_2 = 0$이고 $b_1a = (1, 0)$이다. $b_1 = 1$, $a = (1, 0)$이면 $x = (3, 0, 0)$이고 부호는 $1$이다. $b_1 = -1$, $a = (-1, 0)$이면 $x = (-1, 0, 0)$이고 부호는 $-1$이다. $e_1$은 $\nu$의 정칙값이고 역상은 이 두 점이므로 $\deg \nu = 1 - 1 = 0$이다.
:::

## 예시와 반례

:::example[구면의 바깥쪽 단위 법벡터]
$M = \mathbb{S}^{n-1}$ ($n \ge 2$)이면 $\nu(q) = q$이고 $\nu$는 항등사상이므로 $\deg \nu = 1$입니다. 원환면과 구면은 둘 다 $\mathbb{R}^3$의 콤팩트 연결 곡면이지만 이 수가 다릅니다.
:::

:::example[두 구면에 방향을 주는 네 가지 방법]
$M$이 원점을 중심으로 하고 반지름이 $1$과 $2$인 두 구면의 합집합이면 $M$은 연결이 아니고 방향은 네 가지입니다. (2)의 (i)의 증명이 고르는 것은 두 구면 모두에서 원점의 반대쪽을 법벡터로 하는 방향입니다. $M$은 껍질 $\{x : 1 \le \lVert x \rVert \le 2\}$의 경계이기도 한데, 껍질이 정하는 경계의 방향은 작은 구면에서 원점 쪽을 법벡터로 하므로 앞의 것과 다릅니다.
:::

:::counterexample[콤팩트가 아닌 초곡면에는 방향을 줄 수 없을 수 있다]
뫼비우스 띠 $L$은 $\mathbb{R}^3$ 안의 $2$차원 다양체이지만 (1)에 의해 방향을 줄 수 없습니다. $L$은 콤팩트가 아닙니다. $\psi(0, s) = (2 + s, 0, 0)$은 $s$가 $1$로 갈 때 $(3, 0, 0)$으로 가는데, 이 점은 $L$에 들지 않습니다.
:::

## 확인 질문

:::check[뫼비우스 띠에서 원 하나를 잘라내면 방향을 줄 수 있는가?]
폭을 따라가는 선분 $\{\psi(0, s) : |s| < 1\}$을 잘라내면 줄 수 있습니다. 남은 집합의 점은 $0 < \theta < 2\pi$인 $\theta$와 $s$로 정확히 한 가지로 적히므로, $\psi$가 남은 집합 전체의 매개화가 되고 그 두 편미분이 연속 틀입니다. 가운데 원을 따라 잘라내도 줄 수 있습니다. 남은 집합의 점은 $\theta$와 $s \ne 0$으로 적히는데, $\psi(\theta + 2\pi, s) = \psi(\theta, -s)$이므로 $0 < s < 1$만 쓰면 됩니다. 이때 $\theta$를 $4\pi$만큼 늘려야 제자리로 돌아오고, 그동안 두 편미분은 부호를 바꾸지 않고 돌아옵니다.
:::

:::check[(3)에서 $T$에 $-o^\nu$를 주면 $\deg \nu$는 무엇인가?]
역시 $0$입니다. 정의역의 방향을 바꾸면 차수의 부호가 바뀌고 $-0 = 0$입니다.
:::
