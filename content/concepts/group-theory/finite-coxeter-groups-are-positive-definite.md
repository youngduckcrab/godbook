---
title: 콕세터 군이 유한한 것은 형식이 내적일 때이다
title_en: A Coxeter Group Is Finite Exactly When Its Form Is Positive Definite
aliases: [유한 콕세터 군의 판정, 유한 콕세터 군과 양의 정부호, 콕세터 군의 유한성 판정, finite Coxeter groups are positive definite, finiteness criterion for Coxeter groups]
kind: theorem
field: group-theory
msc: ["20F55", "51F15"]
level: undergrad
summary: "콕세터 군이 유한한 것은 그 쌍선형 형식이 내적인 것과 같다. 그때 콕세터 군은 그 내적공간의 유한 반사군이고 콕세터 군의 근은 반사 근계가 된다. 정해진 각을 이루는 일차독립인 단위벡터들의 반사가 만드는 군이 유한하다는 판정도 얻는다."
requires: [coxeter-system, coxeter-matrix-and-coxeter-group, geometric-form-of-a-coxeter-matrix, geometric-representation-is-faithful, root-system-of-a-coxeter-group, coxeter-presentation-of-a-finite-reflection-group, reflection-root-system, finite-reflection-group, simple-system-of-a-reflection-root-system, simple-reflections-generate-a-reflection-group, angles-between-simple-roots, root-system, inner-product-space, norm-in-inner-product-space, orthogonal-map, cauchy-schwarz-inequality, standard-inner-product, orthonormal-basis, orthonormal-basis-exists, positive-definite-matrix, quadratic-form, injective-iff-surjective-equal-dimension, linear-map-determined-by-basis, dual-space, sum-over-a-finite-set, archimedean-property, number-of-functions, finite-set, subset-of-finite-set, injective-surjective-bijective, square-root-exists]
proof: full
sources:
  - ref: geck-malle-reflection-groups
    loc: "Theorem 2.4 와 그 다음 문단, p.12"
    checked: original
    note: "(1)의 (가)와 (다)가 같다는 것과, 모든 유한 실반사군이 이렇게 나온다는 것이 Theorem 2.4 에 있다. 출처는 유한성 조건의 증명을 다른 책에 미룬다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "Theorem 2.1.1 과 그 뒤의 세 문단, p.15; Theorem 2.2.2, p.18"
    checked: original
    note: "(1)이 Theorem 2.1.1, (2)의 단순계가 Theorem 2.2.2 이다. 출처는 둘 다 다른 책의 증명을 인용한다."
  - ref: singla-finite-coxeter-groups
    loc: "Theorem 1.20, Theorem 1.21, p.6"
    checked: original
    note: "출처는 유한하면 행렬이 양의 정부호라는 것(Theorem 1.21)에 한 문장의 까닭을 붙이고, 유한 콕세터 군이 반사군이라는 것(Theorem 1.20)은 증명 없이 적는다. 이 항목은 거꾸로의 방향도 증명한다."
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "1 Coxeter groups, 1.11, p.15"
    checked: original
    note: "출처는 형식의 값 (e, e)가 모두 0 이상인 콕세터 군을 tame 이라 부르고, 유한하면 tame 이라는 것과 tame 이면서 무한한 것이 있다는 것을 적는다. 반례 '음수 값이 없는 것만으로는 부족하다'가 뒤의 경우의 예이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 경계의 경우를 다시 따졌다. 자기 검토에서 계수가 2 인 근계만의 진술을 아무 계수에 인용한 곳, 출처의 절 번호, 근거 없이 쓴 판정법을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계는 [[coxeter-system|콕세터 계]], $V = V_M$, 단순근 $\alpha_i$, 쌍선형 형식 $B = B_M$은 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]], $\Phi = \Phi(M)$, 근의 반사 $s_\beta$와 $wv$는 [[root-system-of-a-coxeter-group|콕세터 군의 근]]의 것이다. 내적은 [[inner-product-space|내적과 내적공간]], 양의 정부호 행렬은 [[positive-definite-matrix|양의 정부호 행렬]]의 것이다. 반사 근계는 [[reflection-root-system|반사 근계]], 군 $W(\cdot)$는 [[finite-reflection-group|유한 반사군]], 단순계는 [[simple-system-of-a-reflection-root-system|단순계와 양근]]의 것이다. $n$은 $0$ 이상인 정수이고 $(W; s_1, \dots, s_n)$은 크기가 $n$인 콕세터 행렬 $M$의 콕세터 계이다.

다음이 성립한다.

1. (**유한성의 판정**) 다음 두 조건은 서로 동치이고, $n \ge 1$이면 세 조건이 모두 서로 동치이다.
   - (가) $W$는 유한군이다.
   - (나) $B$는 $V$ 위의 내적이다.
   - (다) $(i, j)$ 성분이 $B(\alpha_i, \alpha_j)$인 $n \times n$ 행렬은 양의 정부호이다.
2. (**반사군으로 보기**) $W$가 유한군이라 하고 $V$를 내적 $B$로 내적공간으로 보자. $\Phi$는 $V$ 안의 반사 근계이고 $\{\alpha_1, \dots, \alpha_n\}$은 그 단순계이며, 그 양근은 $M$의 양근과 같다. $w \in W$를 $v$에서의 값이 $wv$인 사상으로 보내는 함수는 $W$에서 $W(\Phi)$로의 동형사상이고, $\beta \in \Phi$에 대한 $s_\beta$를 $\beta$가 정하는 $V$의 반사로 보낸다.
3. (**각으로 만드는 유한 반사군**) $E$가 유한차원 실내적공간이고 $v_1, \dots, v_n$이 $E$의 일차독립인 열이며 모든 $i$, $j$에서
   $$
   \langle v_i, v_j \rangle = B(\alpha_i, \alpha_j)
   $$
   라 하자($i = j$이면 $1$이다). $R = \langle \{s_{v_1}, \dots, s_{v_n}\} \rangle$이라 하면 $W$는 유한군이고 $(R; s_{v_1}, \dots, s_{v_n})$은 $M$의 콕세터 계이다. 또 $\Psi = \{w(v_i) : w \in R,\ 1 \le i \le n\}$은 $E$ 안의 반사 근계이고 $\{v_1, \dots, v_n\}$은 그 단순계이며 $W(\Psi) = R$이다.
:::

:::english
Coxeter systems, $V = V_M$, the simple roots $\alpha_i$, the bilinear form $B = B_M$, $\Phi = \Phi(M)$, the reflections $s_\beta$ of roots, $wv$, inner products, positive definite matrices, reflection root systems, the group $W(\cdot)$ and simple systems are as in their entries. $n$ is an integer with $n \ge 0$ and $(W; s_1, \dots, s_n)$ is a Coxeter system of a Coxeter matrix $M$ of size $n$.

The following hold.

(1) (**Criterion for finiteness**) The first two of the following conditions are equivalent, and if $n \ge 1$ all three are equivalent. (a) $W$ is a finite group. (b) $B$ is an inner product on $V$. (c) The $n \times n$ matrix with $(i, j)$ entry $B(\alpha_i, \alpha_j)$ is positive definite.

(2) (**As a reflection group**) Let $W$ be a finite group and regard $V$ as an inner product space with inner product $B$. Then $\Phi$ is a reflection root system in $V$ and $\{\alpha_1, \dots, \alpha_n\}$ is a simple system of it, whose positive roots are the positive roots of $M$. The map sending $w \in W$ to the map with value $wv$ at $v$ is an isomorphism from $W$ to $W(\Phi)$, and it sends $s_\beta$ for $\beta \in \Phi$ to the reflection of $V$ determined by $\beta$.

(3) (**Finite reflection groups from angles**) Let $E$ be a finite-dimensional real inner product space and $v_1, \dots, v_n$ a linearly independent list in $E$ with $\langle v_i, v_j \rangle = B(\alpha_i, \alpha_j)$ for all $i$, $j$ (so the value is $1$ for $i = j$). Put $R = \langle \{s_{v_1}, \dots, s_{v_n}\} \rangle$. Then $W$ is a finite group and $(R; s_{v_1}, \dots, s_{v_n})$ is a Coxeter system of $M$. Moreover $\Psi = \{w(v_i) : w \in R,\ 1 \le i \le n\}$ is a reflection root system in $E$, $\{v_1, \dots, v_n\}$ is a simple system of it, and $W(\Psi) = R$.
:::

## 직관

콕세터 군은 추상적인 생성원과 관계로 주어집니다. 그 군이 유한한지 알려면 원소를 다 세어 보아야 할 것 같지만, 실제로는 작은 표 하나만 보면 됩니다. 두 생성원씩의 위수로 만든 행렬이 진짜 공간의 길이와 각을 적은 표인지만 확인하면 됩니다.

유한하면 왜 진짜 길이가 생길까요? 아무 내적이나 하나 가져와 군의 원소로 옮긴 것을 모두 더하면, 군이 움직여도 변하지 않는 내적이 됩니다. 군이 유한해서 더할 수 있습니다. 이 내적에서도 $s_i$는 $\alpha_i$를 뒤집고 $B(\alpha_i, v) = 0$인 $v$를 그대로 두므로, 두 형식은 $\alpha_i$마다 눈금만 다를 뿐 같은 것입니다.

거꾸로 진짜 길이가 있으면 왜 유한할까요? 거울을 모두 피한 점을 하나 찍고 군의 원소로 옮겨 봅니다. 옮긴 점들은 모두 원점에서 같은 거리에 있고, 서로 다른 원소로 옮긴 두 점은 거리가 $1$ 이상 떨어져 있습니다. 서로 바짝 붙을 수 없는 점들이 크기가 정해진 상자 안에 무한히 들어갈 수는 없습니다. 상자를 작은 칸으로 나누면 칸마다 점이 많아야 하나이기 때문입니다.

## 증명

:::idea
(가)에서 (나)로는 평균한 내적과 $B$를 견줍니다. (나)에서 (가)로는 모든 $i$에서 $B(x_0, \alpha_i) = 1$인 점 $x_0$의 궤도를 봅니다. 궤도의 점이 서로 $1$ 이상 떨어져 있다는 것을 방이 겹치지 않는다는 것에서 얻고, 좌표를 칸으로 나누어 궤도가 유한하다는 것을 보입니다. (2)는 확인이고, (3)은 $V$를 $E$ 안에 옮겨 놓은 것입니다.
:::

:::hint
$\langle \cdot, \cdot \rangle$이 $W$가 지키는 내적이고 $B(\alpha_i, v) = 0$이면 $s_iv = v$, $s_i\alpha_i = -\alpha_i$입니다. $\langle \alpha_i, v \rangle$는 얼마인가요?
:::

:::hint
$y$와 $x_0$의 거리가 $1$보다 작으면, $\alpha_i$가 단위벡터이므로 $B(y, \alpha_i)$와 $B(x_0, \alpha_i) = 1$의 차는 $1$보다 작습니다. $B(y, \alpha_i)$의 부호는 무엇인가요?
:::

:::proof
$n = 0$이면 $W = \{1\}$, $V = \{0\}$이고 $V$ 위의 하나뿐인 쌍선형 형식은 내적이다(내적과 내적공간의 (7)). $\Phi = \emptyset$이고 $R = \{i_E\}$, $\Psi = \emptyset$이므로 모두 성립한다. $n \ge 1$이라 하자. 콕세터 행렬의 쌍선형 형식과 기하 표현의 (1)에 의해 (다)의 행렬을 $A$라 하면 $B = L_A$이므로, 양의 정부호 행렬의 (7)에 의해 (나)와 (다)는 동치이다.

**(1) (가)이면 (나)이다.** $W$가 유한군이라 하고 $V = \mathbb{R}^n$의 [[standard-inner-product|표준내적]]을 $x \cdot y$로 쓰자. $x, y \in V$에 대하여
$$
(x, y) = \sum_{w \in W} (wx) \cdot (wy)
$$
로 두면 이것은 대칭이고 쌍선형이며, $x \ne 0$이면 $w = 1$의 항이 양수이고 나머지 항이 $0$ 이상이므로 $(x, x) > 0$이다. 곧 내적이다. $u \in W$이면 $w$를 $wu$로 보내는 함수가 $W$의 전단사이므로 $(ux, uy) = (x, y)$이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (3)).

$B(\alpha_i, v) = 0$이면 $s_iv = v$이고 $s_i\alpha_i = -\alpha_i$이므로 $(\alpha_i, v) = (s_i\alpha_i, s_iv) = -(\alpha_i, v)$, 곧 $(\alpha_i, v) = 0$이다. $v \in V$가 아무 벡터이면 $B(\alpha_i, v - B(\alpha_i, v)\alpha_i) = 0$이므로, $d_i = (\alpha_i, \alpha_i) > 0$이라 할 때
$$
(\alpha_i, v) = B(\alpha_i, v)\,d_i
$$
이다. 특히 $B(\alpha_i, \alpha_j)\,d_i = (\alpha_i, \alpha_j) = B(\alpha_i, \alpha_j)\,d_j$이므로 $B(\alpha_i, \alpha_j) \ne 0$이면 $d_i = d_j$이다. $c_i = 1/\sqrt{d_i}$라 하면 모든 $i$, $j$에서
$$
\begin{aligned}
(c_i\alpha_i, c_j\alpha_j) &= c_ic_jd_i\,B(\alpha_i, \alpha_j) \\
&= B(\alpha_i, \alpha_j)
\end{aligned}
$$
이다. $B(\alpha_i, \alpha_j) = 0$이면 양변이 $0$이고, 아니면 $c_ic_jd_i = 1$이기 때문이다. 모든 $i$에서 $\kappa(\alpha_i) = c_i\alpha_i$인 선형사상 $\kappa : V \to V$는 기저를 기저로 보내므로 단사이고, 쌍선형이므로 모든 $v, v' \in V$에서 $B(v, v') = (\kappa(v), \kappa(v'))$이다. 따라서 $B$는 내적이다.

**(1) (나)이면 (가)이다.** $B$가 내적이라 하고 $\lVert \cdot \rVert$를 이 내적의 노름이라 하자. $v \in V$를 $i$번째 성분이 $B(v, \alpha_i)$인 $\mathbb{R}^n$의 원소로 보내는 선형사상은, $B(v, \alpha_1), \dots, B(v, \alpha_n)$이 모두 $0$이면 $v = 0$이므로(내적과 내적공간의 (5)) 단사이다. 차원이 같은 공간 사이의 선형사상이므로 전사이고([[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]), 모든 $i$에서 $B(x_0, \alpha_i) = 1$인 $x_0 \in V$가 있다.

$w \ne w'$이면
$$
\lVert wx_0 - w'x_0 \rVert \ge 1 \qquad (*)
$$
임을 보인다. $u = w^{-1}w' \ne 1$이고 $w$는 $B$를 지키므로 $\lVert wx_0 - w'x_0 \rVert = \lVert x_0 - ux_0 \rVert$이다. 이것이 $1$보다 작다고 하자. $\alpha_i$는 단위벡터이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 모든 $i$에서
$$
\begin{aligned}
|B(ux_0, \alpha_i) - 1| &= |B(ux_0 - x_0, \alpha_i)| \\
&\le \lVert ux_0 - x_0 \rVert < 1
\end{aligned}
$$
이고 $B(ux_0, \alpha_i) > 0$이다. $x \in V$에 대하여 $v$에서의 값이 $B(x, v)$인 범함수를 $f_x$라 하자. [[geometric-representation-is-faithful|기하 표현은 충실하다]]의 (3)의 작용과 집합 $C$를 쓰면 $f_{x_0}, f_{ux_0} \in C$이다. $B(x_0, u^{-1}v) = B(ux_0, v)$이므로 $u \cdot f_{x_0} = f_{ux_0}$이고, $f_{ux_0} \in C \cap (u \cdot C)$이다. $u \ne 1$이므로 같은 항목의 (3)에 어긋난다.

$V$의 정규직교 기저 $b_1, \dots, b_n$을 잡고([[orthonormal-basis-exists|정규직교 기저의 존재]]) $r = \lVert x_0 \rVert$라 하자. 모든 $w \in W$에서 $\lVert wx_0 \rVert = r$이므로 $|B(wx_0, b_k)| \le r$이다. $w \in W$와 $1 \le k \le n$에 대하여
$$
q_w(k) \le n\,B(wx_0, b_k) < q_w(k) + 1
$$
인 정수 $q_w(k)$가 정확히 하나 있다([[archimedean-property|아르키메데스 성질]]의 (4)). $q_w(k)$는 $-nr - 1$보다 크고 $nr$ 이하인 정수이다. 이런 정수는 유한 개이므로 $\{1, \dots, n\}$에서 이 정수들의 집합으로의 함수도 유한 개이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)). $q_w = q_{w'}$이면 두 수 $n\,B(wx_0, b_k)$와 $n\,B(w'x_0, b_k)$의 차의 절댓값은 모든 $k$에서 $1$보다 작다. 곧
$$
|B(wx_0, b_k) - B(w'x_0, b_k)| < \frac{1}{n}
$$
이고, [[orthonormal-basis|정규직교 기저]]의 (3)에 의해
$$
\lVert wx_0 - w'x_0 \rVert^2 < n \cdot \frac{1}{n^2} = \frac{1}{n} \le 1
$$
이고, $(*)$에 의해 $w = w'$이다. 따라서 $w$를 $q_w$로 보내는 함수는 $W$에서 유한집합으로의 단사이고 $W$는 유한군이다.

**(2)** $W$가 유한군이면 (1)에 의해 $B$는 내적이고, 콕세터 군의 근의 (4)에 의해 $\Phi$는 유한집합이다. 같은 항목의 (2)에 의해 $0 \notin \Phi$이고 $\beta \in \Phi$이면 $\mathbb{R}\beta \cap \Phi = \{\beta, -\beta\}$이다. $\beta$는 단위벡터이므로 $\beta$가 정하는 $V$의 반사는 $v$를 $v - 2B(\beta, v)\beta = s_\beta v$로 보내고(같은 항목의 (5)), 이것은 $\Phi$를 $\Phi$로 보낸다. 따라서 $\Phi$는 반사 근계이다. $\alpha_1, \dots, \alpha_n$은 일차독립이고 모든 근은 이들의 계수가 모두 $0$ 이상이거나 모두 $0$ 이하인 일차결합이므로 단순계이며, 양근의 뜻이 같다. $w$를 $v$에서의 값이 $wv$인 사상으로 보내는 준동형은 기하 표현이므로 단사이고, 상은 단순 반사들이 생성하는 군, 곧 $W(\Phi)$이다([[simple-reflections-generate-a-reflection-group|단순 반사가 생성하는 반사군]]의 (3)).

**(3)** 모든 $i$에서 $\iota(\alpha_i) = v_i$인 선형사상 $\iota : V \to E$는 $v_1, \dots, v_n$이 일차독립이므로 단사이고, 쌍선형이므로 모든 $v, v' \in V$에서 $B(v, v') = \langle \iota(v), \iota(v') \rangle$이다. 따라서 $B$는 내적이고 (1)에 의해 $W$는 유한군이다. $\iota$는 내적공간 $V$에서 $E$로의 [[orthogonal-map|직교사상]]이므로, (2)와 반사 근계의 (4)의 (iii), 단순계와 양근의 (5)에 의해 $\iota(\Phi)$는 $E$ 안의 반사 근계이고 $\{v_1, \dots, v_n\}$은 그 단순계이다. 단순 반사가 생성하는 반사군의 (3)에 의해 $W(\iota(\Phi)) = R$이고, 같은 항목의 (2)에 의해 $\iota(\Phi)$의 원소는 $w(v_i)$($w \in R$) 꼴이며 $w(\iota(\Phi)) = \iota(\Phi)$이므로 $\Psi = \iota(\Phi)$이다.

[[coxeter-presentation-of-a-finite-reflection-group|유한 반사군의 콕세터 표시]]의 (1)에 의해 $(R; s_{v_1}, \dots, s_{v_n})$은 $\{v_1, \dots, v_n\}$의 콕세터 행렬 $M'$의 콕세터 계이다. $i \ne j$이고 $m' = m'(i, j)$라 하면 [[angles-between-simple-roots|두 단순근 사이의 각]]의 (2)에 의해 $\langle v_i, v_j \rangle = -\cos(\pi/m')$이다. $B(\alpha_i, \alpha_j) = -\cos(\pi/m')$이고 $m'$은 유한하므로, 콕세터 행렬의 쌍선형 형식과 기하 표현의 (1)에 의해 $m(i, j)$는 $\infty$가 아니고 $m'$과 같다. 따라서 $M' = M$이다.
:::

## 예시와 반례

:::example[생성원이 셋인 두 경우]
$m(1, 2) = 5$, $m(2, 3) = 3$, $m(1, 3) = 2$라 하고 $c = \cos(\pi/5) = \tfrac{1 + \sqrt{5}}{4}$라 합시다. $v = x\alpha_1 + y\alpha_2 + z\alpha_3$에서
$$
\begin{aligned}
B(v, v) &= (x - cy)^2 + \bigl(z - \tfrac{1}{2}y\bigr)^2 \\
&\quad + \bigl(\tfrac{3}{4} - c^2\bigr)y^2
\end{aligned}
$$
이고 $\tfrac{3}{4} - c^2 = \tfrac{3 - \sqrt{5}}{8} > 0$입니다. 이 값은 $y = 0$이고 $x = z = 0$일 때만 $0$이므로 $B$는 내적이고 $W$는 유한군입니다. $m(1, 2) = 6$으로 바꾸면 $c^2 = \tfrac{3}{4}$이어서 마지막 항이 사라집니다. $y = 1$, $x = c$, $z = \tfrac{1}{2}$에서 값이 $0$이므로 $W$는 무한군입니다.
:::

:::example[각만으로 정육면체의 대칭군 찾기]
$\mathbb{R}^3$에서 $v_1 = \tfrac{1}{\sqrt{2}}(1, -1, 0)$, $v_2 = \tfrac{1}{\sqrt{2}}(0, 1, -1)$, $v_3 = (0, 0, 1)$이라 합시다. 내적은 $\langle v_1, v_2 \rangle = -\tfrac{1}{2} = -\cos(\pi/3)$, $\langle v_2, v_3 \rangle = -\tfrac{1}{\sqrt{2}} = -\cos(\pi/4)$, $\langle v_1, v_3 \rangle = 0$입니다. (3)에 의해 세 반사가 생성하는 군은 유한하고, 관계는 $m(1, 2) = 3$, $m(2, 3) = 4$, $m(1, 3) = 2$에서 오는 것이 전부입니다. 군이 유한하다는 것을 원소를 늘어놓지 않고 알았습니다.
:::

:::counterexample[각이 맞아도 일차종속이면 안 된다]
(3)에서 일차독립이라는 조건을 뺄 수 없습니다. $\mathbb{R}^2$에서 서로 $2\pi/3$의 각을 이루는 단위벡터 $v_1, v_2, v_3$은 두 개씩의 내적이 모두 $-\tfrac{1}{2} = -\cos(\pi/3)$입니다. 세 반사가 생성하는 군은 정삼각형의 대칭군으로 원소가 $6$개입니다. 그러나 $m(1, 2) = m(2, 3) = m(1, 3) = 3$인 콕세터 군은 무한군입니다.
:::

:::counterexample[음수 값이 없는 것만으로는 부족하다]
모든 $v$에서 $B(v, v) \ge 0$이어도 $W$가 유한하다고 할 수 없습니다. $n = 2$, $m(1, 2) = \infty$이면 $B(x\alpha_1 + y\alpha_2, x\alpha_1 + y\alpha_2) = (x - y)^2 \ge 0$이지만 $\alpha_1 + \alpha_2$에서 값이 $0$이고 $W$는 무한군입니다.
:::

## 확인 질문

:::check[$W$가 유한군이면 $m(i, j)$가 $\infty$일 수 없다는 것을 (나)에서 어떻게 아는가?]
$m(i, j) = \infty$이면 $B(\alpha_i, \alpha_j) = -1$이므로 $B(\alpha_i + \alpha_j, \alpha_i + \alpha_j) = 1 - 2 + 1 = 0$입니다. $\alpha_i + \alpha_j \ne 0$이므로 $B$는 내적이 아닙니다.
:::

:::check[$n = 1$일 때 (1)의 증명에서 $x_0$의 궤도는 무엇인가?]
$V = \mathbb{R}\alpha_1$이고 $B(\alpha_1, \alpha_1) = 1$이므로 $x_0 = \alpha_1$입니다. 궤도는 $\{\alpha_1, -\alpha_1\}$이고 두 점의 거리는 $2$입니다.
:::
