---
title: 비르만–슈윙거 방법으로 음의 고윳값 세기
title_en: Counting Negative Eigenvalues by the Birman–Schwinger Method
aliases: [비르만-슈윙거 원리, 묶인 상태의 수, 음의 고윳값의 최소최대 원리, Birman–Schwinger principle, counting bound states, min-max principle below zero]
kind: theorem
field: partial-differential-equations
msc: ["35P15", "35J10", "81Q10", "47A75"]
level: grad
summary: 멀리서 0 으로 가는 퍼텐셜의 음의 고윳값을, 온 공간의 문제를 콤팩트 작용소의 고윳값 1 의 문제로 바꾸어 센다. 음의 고윳값의 수가 이차형식이 음수인 부분공간의 가장 큰 차원과 같다는 것, 에너지의 하한이 음수이면 바닥 상태가 있다는 것, 최소최대 공식, 1차원과 2차원에서는 얕은 우물도 묶는다는 것을 증명한다.
requires: [complex-l2-and-sobolev-spaces, sobolev-space-h1-zero, smooth-bump-functions, riesz-representation-in-hilbert-space, compact-operator, rellich-theorem, self-adjoint-operator, spectral-theorem-for-compact-self-adjoint-operators, orthogonal-decomposition-of-a-hilbert-space, piecewise-c1-function, sobolev-functions-on-an-interval, weak-derivatives-of-classical-functions, polar-coordinates-in-rn, extreme-value-theorem-for-compact-spaces]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 16 (pp.93–100), Chapter 9 (pp.51–53), 식 (9.1), (9.2)"
    checked: original
    note: "16장은 퍼텐셜 −2 sech² 하나에서 음의 고윳값과 연속 스펙트럼을 다루며, 방정식에 ½ 이 없다. 9장의 레일리 원리와 푸앵카레의 최소최대 공식은 이 항목의 (4), (5)와 같은 꼴인데, 출처는 고유벡터가 기저를 이루는 경우에 적고 이 항목은 음의 고윳값에만 쓴다. 비르만–슈윙거 작용소를 쓰는 (1)–(7)의 증명은 이 출처를 따르지 않고 이 사이트에서 썼다. 내용은 널리 알려진 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $V : \mathbb{R}^n \to \mathbb{R}$는 유계이며 상자마다 적분가능하고, $\lVert x \rVert \to \infty$이면 $V(x) \to 0$이라 하자. $\mathbf{H}^1 = \mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$, $J$, $\mathsf{D}_j$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이고 $Vu$는 $\mathsf{M}_Vu$를 줄인 것이다. $v, u \in \mathbf{H}^1$에 대하여
$$
\begin{aligned}
a(v, u) &= \tfrac12\sum_{j=1}^{n}\langle \mathsf{D}_jv, \mathsf{D}_ju \rangle \\
&\quad + \langle v, Vu \rangle, \\
q_V(u) &= a(u, u) \\
&= \tfrac12\lVert \mathsf{D}u \rVert^2 + \langle u, Vu \rangle
\end{aligned}
$$
로 둔다. 실수 $E$와 $u \in \mathbf{H}^1$이 모든 $v \in \mathbf{H}^1$에서 $a(v, u) = E\langle v, u \rangle$를 만족할 때, $u \ne 0$이면 $u$를 $V$의 **묶인 상태**, $E$를 $V$의 **고윳값**이라 한다. 같은 $E$에서 이런 $u$ 전체에 $0$을 더한 부분공간을 $E$의 **고유공간**, 그 차원을 **중복도**라 한다. "중복도까지 센다"는 것은 고유공간의 차원을 더한다는 뜻이다.

$s > 0$에 대하여
$$
b_s(v, u) = \tfrac12\sum_{j=1}^{n}\langle \mathsf{D}_jv, \mathsf{D}_ju \rangle + \tfrac{s^2}{2}\langle v, u \rangle
$$
로 둔다. $b_s$는 $\mathbf{H}^1$의 내적이고 그 노름은 $\mathbf{H}^1$의 노름과 서로 상수배로 눌린다. 모든 $v \in \mathbf{H}^1$에서
$$
b_s(v, K_su) = -\langle v, Vu \rangle
$$
인 유계 작용소 $K_s : \mathbf{H}^1 \to \mathbf{H}^1$이 정확히 하나 있다. $K_s$를 **비르만–슈윙거 작용소**라 부른다.

**비르만–슈윙거 방법**은 다음 절차이다.

- **쓸 수 있는 때.** 퍼텐셜이 멀리서 $0$으로 가고 음의 고윳값의 수나 존재를 알고 싶을 때. 해의 식이 없어도 되고 차원을 가리지 않는다.
- **첫째 단계.** $E = -\frac{s^2}{2}$으로 두고 $a(v, u) = E\langle v, u \rangle$를 $K_su = u$로 바꾸어 적는다.
- **둘째 단계.** $K_s$의 $1$ 이상인 고윳값을 센다. 이것이 $-\frac{s^2}{2}$ 이하인 고윳값의 수이다((2)).
- **셋째 단계.** 고윳값의 값까지 필요하면 시험함수를 넣은 $q_V$로 위에서 누른다((3)–(5)).
- **안 되는 때.** $E \ge 0$인 고윳값에는 쓸 수 없다. $b_s$가 내적이 되려면 $s > 0$이어야 한다. $V$가 멀리서 $0$으로 가지 않으면 $K_s$가 콤팩트가 아닐 수 있다.

다음이 성립한다.

1. (**콤팩트**) $K_s$는 $b_s$를 내적으로 하는 힐베르트 공간 $\mathbf{H}^1$의 자기수반인 [[compact-operator|콤팩트 작용소]]이다.
2. (**비르만–슈윙거 원리**) $s > 0$이라 하자.
   - (i) $u \in \mathbf{H}^1$에 대하여, $u$가 고윳값 $-\frac{s^2}{2}$의 고유공간에 드는 것은 정확히 $K_su = u$일 때이다. 따라서 음의 고윳값의 고유공간은 유한차원이다.
   - (ii) 다음 세 수는 유한하고 서로 같다. (a) $-\frac{s^2}{2}$ 이하인 $V$의 고윳값을 중복도까지 센 수. (b) $1$ 이상인 $K_s$의 고윳값을 고유공간의 차원까지 센 수. (c) 모든 $u \in F$에서 $q_V(u) \le -\frac{s^2}{2}\lVert u \rVert^2$인 $\mathbf{H}^1$의 부분공간 $F$의 차원의 최댓값.
3. (**세는 공식**) $0$이 아닌 모든 $u \in F$에서 $q_V(u) < 0$인 $\mathbf{H}^1$의 유한차원 부분공간 $F$의 차원의 상한을 $N(V)$로 쓴다. $N(V)$는 음의 고윳값을 중복도까지 센 수와 같다. 둘 다 $\infty$일 수 있다.
4. (**바닥 상태**) $\lVert u \rVert = 1$인 $u \in \mathbf{H}^1$에 걸친 $q_V(u)$의 하한을 $E_0$이라 하자. $E_0 < 0$이면 $E_0$은 $V$의 가장 작은 고윳값이고, $\lVert u \rVert = 1$인 $u$가 $q_V(u) = E_0$을 만족하는 것은 정확히 $u$가 $E_0$의 묶인 상태일 때이다.
5. (**최소최대 공식**) $k$가 자연수이고 음의 고윳값이 중복도까지 세어 $k$개 이상 있다고 하자. 작은 것부터 중복도만큼 되풀이하여 $E_1 \le E_2 \le \dots \le E_k$로 적으면
   $$
   E_k = \min_{\dim F = k}\ \max_{\substack{u \in F \\ \lVert u \rVert = 1}} q_V(u)
   $$
   이다. $F$는 $\mathbf{H}^1$의 $k$차원 부분공간에 걸친다. 음의 고윳값이 $k$개보다 적으면 $k$차원인 모든 $F$에서 이 최댓값은 $0$ 이상이다.
6. (**얕은 우물**) $n$이 $1$이나 $2$이고, 모든 $x$에서 $V(x) \le 0$이며, $V$가 연속이고 $V(x_0) < 0$인 점 $x_0$이 있다고 하자. 그러면 $N(V) \ge 1$이다.
7. (**상미분방정식의 해와 같다**) $n = 1$이고 $V$가 모든 유계 닫힌구간에서 [[piecewise-c1-function|조각마다 연속]]이라 하자. $u \in \mathbf{H}^1$이 고윳값 $E$의 고유공간에 드는 것은 정확히 다음과 같은 $\psi : \mathbb{R} \to \mathbb{C}$가 있어 $u = J\psi$일 때이다. $\psi$는 연속미분가능하고, $V$가 연속인 모든 점에서 $\psi'' = 2(V - E)\psi$이며, $\int_{\mathbb{R}}|\psi|^2 < \infty$이다.
:::

:::english
Let $V : \mathbb{R}^n \to \mathbb{R}$ be bounded, integrable on boxes, with $V(x) \to 0$ as $\lVert x \rVert \to \infty$. On $\mathbf{H}^1 = \mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$ put $a(v, u) = \frac12\sum_j\langle \mathsf{D}_jv, \mathsf{D}_ju \rangle + \langle v, Vu \rangle$ and $q_V(u) = a(u, u)$. A nonzero $u$ with $a(v, u) = E\langle v, u \rangle$ for all $v$ is a **bound state** of $V$ with **eigenvalue** $E$. For $s > 0$ let $b_s(v, u) = \frac12\sum_j\langle \mathsf{D}_jv, \mathsf{D}_ju \rangle + \frac{s^2}{2}\langle v, u \rangle$; this is an inner product with a norm equivalent to that of $\mathbf{H}^1$, and the **Birman–Schwinger operator** $K_s$ is defined by $b_s(v, K_su) = -\langle v, Vu \rangle$. The **Birman–Schwinger method** rewrites the eigenvalue equation at $E = -s^2/2$ as $K_su = u$, counts the eigenvalues of $K_s$ that are at least $1$, and bounds energies from above by test functions in $q_V$. It does not reach $E \ge 0$, and $K_s$ need not be compact if $V$ does not tend to $0$.

1. $K_s$ is compact and self-adjoint for the inner product $b_s$.
2. (**Birman–Schwinger principle**) (i) $u$ lies in the eigenspace of $-s^2/2$ exactly when $K_su = u$; so eigenspaces of negative eigenvalues are finite dimensional. (ii) The following are finite and equal: (a) the number of eigenvalues of $V$ that are at most $-s^2/2$, with multiplicity; (b) the number of eigenvalues of $K_s$ that are at least $1$, with multiplicity; (c) the largest dimension of a subspace $F$ of $\mathbf{H}^1$ with $q_V(u) \le -\frac{s^2}{2}\lVert u \rVert^2$ on $F$.
3. (**Counting**) Let $N(V)$ be the supremum of the dimensions of finite-dimensional subspaces of $\mathbf{H}^1$ on which $q_V < 0$ except at $0$. It equals the number of negative eigenvalues with multiplicity; both may be $\infty$.
4. (**Ground state**) Let $E_0$ be the infimum of $q_V(u)$ over $\lVert u \rVert = 1$. If $E_0 < 0$, it is the lowest eigenvalue, and the unit vectors with $q_V(u) = E_0$ are exactly its normalised bound states.
5. (**Min-max**) If there are at least $k$ negative eigenvalues, listed with multiplicity as $E_1 \le \dots \le E_k$ from the lowest, then $E_k$ is the minimum over $k$-dimensional subspaces $F$ of the maximum of $q_V$ over unit vectors of $F$. If there are fewer than $k$, this maximum is at least $0$ for every such $F$.
6. (**Shallow wells**) If $n$ is $1$ or $2$, $V \le 0$ everywhere, and $V(x_0) < 0$ at some point $x_0$ where $V$ is continuous, then $N(V) \ge 1$.
7. Let $n = 1$ and let $V$ be piecewise continuous on bounded closed intervals. Then $u$ lies in the eigenspace of $E$ exactly when $u = J\psi$ for a continuously differentiable square-integrable $\psi$ with $\psi'' = 2(V - E)\psi$ wherever $V$ is continuous.
:::

## 직관

온 공간에서 고윳값을 찾는 일은 어렵습니다. 공간이 무한히 넓어서 파동이 멀리 달아날 수 있고, 그래서 에너지를 가장 낮추려고 고른 함수들이 어디에도 모이지 않을 수 있습니다. 비르만–슈윙거 방법은 질문을 뒤집습니다. "이 퍼텐셜의 고윳값은 얼마인가" 대신 "에너지를 $-\frac{s^2}{2}$으로 정해 놓았을 때, 이 퍼텐셜은 그 에너지의 상태를 묶기에 충분히 센가"라고 묻습니다.

저울에 견주어 봅시다. 한쪽에는 그 에너지로 묶이는 데 드는 비용 $b_s(u, u)$를 놓고, 다른 쪽에는 퍼텐셜이 주는 이득 $-\langle u, Vu \rangle$를 놓습니다. 비용에 대한 이득의 비가 $1$이면 꼭 맞게 묶입니다. $K_s$의 고윳값은 이 비가 가질 수 있는 특별한 값들입니다. 이득은 $V$가 있는 곳에서만 생기므로, 멀리 달아나는 함수는 이득이 없어 걱정하지 않아도 됩니다. 이것이 $K_s$가 콤팩트라는 말의 뜻입니다.

$s$를 키우면 비용이 늘어 비가 줄어듭니다. 비가 $1$보다 컸다면 $s$를 키우는 동안 언젠가 정확히 $1$을 지나고, 그 순간의 $-\frac{s^2}{2}$이 진짜 고윳값입니다. 그래서 어떤 에너지에서 비가 $1$을 넘는 방향의 수를 세면, 그보다 낮은 고윳값의 수를 센 것이 됩니다.

1차원과 2차원에서 얕은 우물도 묶는 까닭은 아주 넓게 퍼진 함수의 비용이 얼마든지 작을 수 있기 때문입니다. 높이를 $1$로 유지한 채 천천히 $0$으로 내려오는 데 드는 운동에너지를 $0$에 가깝게 할 수 있습니다.

## 증명

:::idea
(2)의 (ii)가 중심이다. 모르는 고윳값이 남아 있다면, 이미 아는 묶인 상태에 수직인 공간에서 비의 상한을 $s$의 함수로 본다. 이 함수는 연속이고 $s$가 크면 $1$보다 작으므로 $1$을 지나는 곳이 있고, 거기서 새 묶인 상태가 나온다.
:::

:::hint
$K_s$가 콤팩트라는 것은 $V$를 큰 공 밖에서 $0$으로 자른 것부터 보인다. 자른 퍼텐셜에는 유계 열린집합의 렐리히 정리를 쓸 수 있다.
:::

:::hint
새로 찾은 $w$는 처음에는 수직인 공간의 $v$에서만 방정식을 만족한다. 이미 아는 묶인 상태 $v$에서는 양쪽이 모두 $0$이 된다.
:::

:::proof
$|V| \le L$인 수 $L$을 잡는다. $V$가 실수값이므로 $a(v, u) = \overline{a(u, v)}$이고 $q_V(u)$와 $\langle u, Vu \rangle$는 실수이다. $b_s(v, v) \ge \frac{s^2}{2}\lVert v \rVert^2$이므로 $b_s$의 노름을 $\lVert \cdot \rVert_{(s)}$로 쓰면 $\lVert v \rVert \le \frac{\sqrt2}{s}\lVert v \rVert_{(s)}$이다. $v$를 $\langle v, Vu \rangle$로 보내는 범함수의 크기는 $L\lVert u \rVert\lVert v \rVert$ 이하이므로 [[riesz-representation-in-hilbert-space|리스 표현 정리]]의 (2)에 의해 $K_su$가 정해지고, $K_s$는 선형이며 유계이다. $V$ 대신 다른 유계 함수를 쓸 때도 같다.

**1의 증명.** $b_s(K_su, v) = \overline{b_s(v, K_su)} = -\langle Vu, v \rangle = -\langle u, Vv \rangle = b_s(u, K_sv)$이므로 [[self-adjoint-operator|자기수반]]이다.

자연수 $m$에 대하여 $V_m$을 $\lVert x \rVert < m$에서 $V$, 그 밖에서 $0$인 함수라 하고 그것으로 만든 작용소를 $K_{s,m}$이라 하자. $\varepsilon_m = \sup_{\lVert x \rVert \ge m}|V(x)|$이면
$$
\begin{aligned}
&|b_s(v, (K_s - K_{s,m})u)| \\
&\ \le \varepsilon_m\lVert v \rVert\lVert u \rVert \le \frac{2\varepsilon_m}{s^2}\lVert v \rVert_{(s)}\lVert u \rVert_{(s)}
\end{aligned}
$$
이므로 작용소 노름으로 $\lVert K_s - K_{s,m} \rVert_{\mathrm{op}} \le \frac{2\varepsilon_m}{s^2} \to 0$이다. 콤팩트 작용소의 (5)에 의해 $K_{s,m}$이 콤팩트임을 보이면 된다.

$B = B(0, 2m)$이라 하고, $\lVert x \rVert \le m$에서 $1$이고 $B$에 포함되는 어떤 콤팩트 집합 밖에서 $0$이며 $0 \le \chi \le 1$인 매끄러운 $\chi$를 잡는다([[smooth-bump-functions|매끄러운 범프 함수]]의 (2)에서 바깥 반지름을 $\frac{3m}{2}$으로 둔다). $\iota u = \operatorname{res}_B(\mathsf{M}_\chi u)$라 하자. $u$를 $\iota u$로 보내는 사상은 $\mathbf{H}^1$에서 $\mathbf{H}^1_0(B; \mathbb{C})$로 가는 유계 작용소이고([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (3)의 (ii)와 복소수값 𝐋² 과 소볼레프 공간의 (7)의 (iv)), [[rellich-theorem|렐리히 정리]]의 (1)과 복소수값 𝐋² 과 소볼레프 공간의 (2)의 (iv)에 의해 $\mathbf{L}^2(B; \mathbb{C})$로의 콤팩트 작용소이다. $V_mu = V_m\chi u$이므로
$$
\begin{aligned}
\lVert K_{s,m}u \rVert_{(s)}^2 &= -\langle K_{s,m}u, V_m\chi u \rangle \\
&\le \frac{\sqrt2L}{s}\lVert K_{s,m}u \rVert_{(s)}\lVert \iota u \rVert
\end{aligned}
$$
이고, 곧 $\lVert K_{s,m}u \rVert_{(s)} \le \frac{\sqrt2L}{s}\lVert \iota u \rVert$이다. $\mathbf{H}^1$의 단위 공의 유한 부분집합 $G$를, 단위 공의 모든 $u$에 $\lVert \iota u - \iota g \rVert < \varepsilon$인 $g \in G$가 있도록 잡으면 $\lVert K_{s,m}u - K_{s,m}g \rVert_{(s)} < \frac{\sqrt2L}{s}\varepsilon$이다. 콤팩트 작용소의 (1)에 의해 $K_{s,m}$은 콤팩트이다.

**2의 (i)의 증명.** $a(v, u) = -\frac{s^2}{2}\langle v, u \rangle$는 $b_s(v, u) = -\langle v, Vu \rangle = b_s(v, K_su)$와 같다. 모든 $v$에서 그런 것은 정확히 $u = K_su$일 때이다. 콤팩트 작용소의 (8)에 의해 $\operatorname{Ker}(i - K_s)$는 유한차원이다($i$는 항등함수).

**묶인 상태의 직교.** $E \ne E'$이고 $u$, $z$가 각각의 고유공간에 들면 $E\langle z, u \rangle = a(z, u) = \overline{a(u, z)} = E'\langle z, u \rangle$이므로 $\langle z, u \rangle = 0$이다. 따라서 서로 다른 고윳값 $E_j$의 $u_j$들의 유한합 $u$에 대하여
$$
q_V(u) = \sum_jE_j\lVert u_j \rVert^2 \quad (\dagger)
$$
이다.

**2의 (ii)의 증명.** 고윳값이 $-\frac{s^2}{2}$ 이하인 묶인 상태 전체의 생성을 $\Lambda$라 하자. (a)는 $\dim\Lambda$이다. $(\dagger)$에 의해 $\Lambda$에서 $q_V(u) \le -\frac{s^2}{2}\lVert u \rVert^2$이다.

(b)와 (c)가 같다. $b_s(K_su, u) = -\langle Vu, u \rangle$이므로 $q_V(u) \le -\frac{s^2}{2}\lVert u \rVert^2$인 것은 정확히
$$
b_s(K_su, u) \ge b_s(u, u)
$$
일 때이다. [[spectral-theorem-for-compact-self-adjoint-operators|콤팩트 자기수반작용소의 스펙트럼 정리]]의 (1), (2)에 의해 $1$ 이상인 $K_s$의 고윳값은 유한 개이고 고유공간은 유한차원이며 서로 직교한다. 그 직교합을 $H_1$이라 하면 $H_1$에서 $b_s(K_su, u) \ge b_s(u, u)$이므로 $H_1$은 (c)의 조건을 만족한다. 거꾸로 $F$가 (c)의 조건을 만족하고 $\dim F > \dim H_1$이라 하자. $b_s$에 대하여 $H_1$에 수직인 $0 \ne u \in F$가 있다. 같은 정리의 (4)에 의해 $u$는 $K_s$의 핵의 원소와 고윳값 $\lambda < 1$의 고유벡터들 $P_\lambda u$의 직교합이고 $b_s(K_su, u) = \sum_{\lambda < 1}\lambda\lVert P_\lambda u \rVert_{(s)}^2$이다. $1$보다 작은 양의 고윳값이 있으면 그 가운데 최댓값이 있으므로((2)), 어느 경우든 $\theta < 1$인 $\theta \ge 0$이 있어 이 합은 $\theta b_s(u, u)$ 이하이다. $b_s(u, u) > 0$이므로 (c)의 조건에 어긋난다. 따라서 (b) $=$ (c)이고 유한하다.

$\Lambda$가 (c)의 조건을 만족하므로 (a) $\le$ (c)이다. 이제 $\dim F > \dim\Lambda$이고 $F$가 (c)의 조건을 만족한다고 하고 모순을 얻자. $\Lambda$는 유한차원이고 $\Lambda \subseteq \mathbf{H}^1$이다. 모든 $e \in \Lambda$에서 $\langle u, e \rangle = 0$인 $u \in \mathbf{H}^1$ 전체를 $X$라 하자. $X$는 $\mathbf{H}^1$의 닫힌 부분공간이고, 차원을 세면 $0 \ne u_0 \in F \cap X$가 있다. $r \ge s$에 대하여
$$
\mu(r) = \sup_{0 \ne u \in X}\frac{-\langle u, Vu \rangle}{b_r(u, u)}
$$
로 둔다.

- $q_V(u_0) \le -\frac{s^2}{2}\lVert u_0 \rVert^2$은 $-\langle u_0, Vu_0 \rangle \ge b_s(u_0, u_0) > 0$이라는 말이므로 $\mu(s) \ge 1$이고, 모든 $r$에서 $\mu(r) > 0$이다.
- $-\langle u, Vu \rangle \le L\lVert u \rVert^2 \le \frac{2L}{r^2}b_r(u, u)$이므로 $\mu(r) \le \frac{2L}{r^2}$이다.
- $s \le r \le r'$이면 $b_r \le b_{r'} \le (\frac{r'}{r})^2b_r$이므로 $(\frac{r}{r'})^2\mu(r) \le \mu(r') \le \mu(r)$이다. 따라서 $\mu$는 연속이다.

집합 $\{r \ge s : \mu(r) \ge 1\}$은 $s$를 품고, 둘째에 의해 유계이며, 셋째에 의해 닫혀 있다. 그 최댓값을 $s^*$라 하자. $\mu(s^*) > 1$이면 연속성에 의해 $s^*$보다 조금 큰 $r$에서도 $\mu(r) \ge 1$이므로 $\mu(s^*) = 1$이다.

$X$에 내적 $b_{s^*}$를 주고, 모든 $v \in X$에서 $b_{s^*}(v, Tu) = -\langle v, Vu \rangle$인 $T : X \to X$를 생각하자. $T$는 $K_{s^*}$를 $X$로 제한한 것에 $b_{s^*}$에 대한 $X$로의 [[orthogonal-decomposition-of-a-hilbert-space|직교사영]]을 합성한 것이므로 콤팩트이고(콤팩트 작용소의 (3), (4)), (1)의 첫 줄과 같은 계산으로 자기수반이다. $b_{s^*}(Tu, u) = -\langle u, Vu \rangle$이므로 $b_{s^*}(u, u) = 1$인 $u$에 걸친 $b_{s^*}(Tu, u)$의 상한은 $\mu(s^*) = 1$이다. 스펙트럼 정리의 (4)에 의해 $b_{s^*}(Tu, u) = \sum_\lambda\lambda b_{s^*}(P_\lambda u, P_\lambda u)$이므로, $T$에는 양의 고윳값이 있고 가장 큰 고윳값이 바로 이 상한 $1$이다. 곧 $Tw = w$인 $0 \ne w \in X$가 있고
$$
b_{s^*}(v, w) = -\langle v, Vw \rangle \quad (\ddagger)
$$
가 모든 $v \in X$에서 성립한다.

$(\ddagger)$는 모든 $v \in \Lambda$에서도 성립한다. $v$가 고윳값 $E$의 묶인 상태이면 $w \in X$이므로 $\langle v, w \rangle = 0$이고
$$
\begin{aligned}
&b_{s^*}(v, w) + \langle v, Vw \rangle \\
&\ = a(v, w) = \overline{a(w, v)} \\
&\ = E\langle v, w \rangle = 0
\end{aligned}
$$
이기 때문이다. $v \in \mathbf{H}^1$의 $\mathbf{L}^2$에서의 $\Lambda$로의 직교사영은 $\Lambda \subseteq \mathbf{H}^1$의 원소이고, 그것을 뺀 나머지는 $X$의 원소이다. 따라서 $(\ddagger)$는 모든 $v \in \mathbf{H}^1$에서 성립하고, $w$는 고윳값 $-\frac{s^{*2}}{2} \le -\frac{s^2}{2}$의 묶인 상태이다. 그러면 $w \in \Lambda \cap X = \{0\}$이므로 모순이다. 따라서 (c) $\le$ (a)이다.

**3의 증명.** 음의 고윳값의 묶인 상태들이 생성하는 유한차원 공간에서는 $(\dagger)$에 의해 $0$ 말고는 $q_V < 0$이므로, 중복도까지 센 수는 $N(V)$ 이하이다. 거꾸로 $F$가 유한차원이고 $0$ 말고는 $q_V < 0$이라 하자. $F$의 단위벡터 전체는 콤팩트이고 $q_V$는 연속이므로([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)) $F$에서 $q_V(u) \le -\frac{s^2}{2}\lVert u \rVert^2$인 $s > 0$이 있다. (2)의 (ii)에 의해 $\dim F$는 $-\frac{s^2}{2}$ 이하인 고윳값의 수 이하이고, 따라서 음의 고윳값의 수 이하이다.

**4의 증명.** $q_V(u) \ge -L\lVert u \rVert^2$이므로 $E_0$은 실수이다. $E_0 < 0$이면 (3)에 의해 음의 고윳값이 있고, (2)의 (ii)에 의해 그 하나보다 크지 않은 고윳값은 유한 개이므로 가장 작은 고윳값 $E_1 < 0$이 있다. 그 묶인 상태에서 $q_V(u) = E_1\lVert u \rVert^2$이므로 $E_0 \le E_1$이다. $E_0 < E_1$이면 $q_V(u) \le -\frac{s^2}{2}\lVert u \rVert^2$, $-\frac{s^2}{2} < E_1$인 $u \ne 0$과 $s > 0$이 있고, (2)의 (ii)에 의해 $-\frac{s^2}{2}$ 이하인 고윳값이 있어 모순이다. 따라서 $E_0 = E_1$이다. $\lVert u \rVert = 1$이고 $q_V(u) = E_0$이라 하자. $v \in \mathbf{H}^1$이면 실수 $t$의 이차함수 $q_V(u + tv) - E_0\lVert u + tv \rVert^2$은 $0$ 이상이고 $t = 0$에서 $0$이므로 그 일차항 $2\operatorname{Re}(a(v, u) - E_0\langle v, u \rangle)$은 $0$이다. $v$ 대신 $iv$를 넣으면 허수부도 $0$이다.

**5의 증명.** (2)의 (ii)에 의해 음수마다 그 이하인 고윳값은 유한 개이므로 작은 것부터 적을 수 있다. 같은 고유공간 안에서는 서로 수직이 되게 골라 직교하는 묶인 상태 $e_1, \dots, e_k$를 잡으면 그 생성에서 $q_V(u) \le E_k\lVert u \rVert^2$이고 $e_k$에서 등호이므로 최댓값은 $E_k$이다. $\dim F = k$인 아무 $F$에서 최댓값을 $M$이라 하자. $M < 0$이면 $M = -\frac{s^2}{2}$으로 쓰고 (2)의 (ii)를 쓴다. $M$ 이하인 고윳값이 $k$개 이상이므로 음의 고윳값이 $k$개 이상이고 $E_k \le M$이다. $M \ge 0 > E_k$이면 분명하다.

**6의 증명.** $q_V(u) < 0$인 $u \in \mathbf{H}^1$을 하나 찾으면 된다. $x_0$을 중심으로 하는 공 $B$와 $c > 0$이 있어 $B$에서 $V \le -c$이다. $u = Jf$이고 $f$가 실수값이며 $B$에서 $f \ge \frac12$이면 $\langle u, Vu \rangle \le -\frac c4\operatorname{vol}(B)$이므로, $\frac12\lVert \mathsf{D}u \rVert^2$을 얼마든지 작게 할 수 있음을 보이면 된다. $n = 1$이면 $f(x) = e^{-\varepsilon|x|}$에서
$$
\tfrac12\lVert \mathsf{D}u \rVert^2 = \tfrac12\varepsilon^2\int_{\mathbb{R}}e^{-2\varepsilon|x|}\,dx = \frac\varepsilon2
$$
이고, $\varepsilon$이 작으면 $B$에서 $f \ge \frac12$이다. $n = 2$이면 $p(t)$를 $t \le 0$에서 $1$, $0 \le t \le 1$에서 $1 - 3t^2 + 2t^3$, $t \ge 1$에서 $0$인 연속미분가능한 함수라 하고, $m \ge 2$에 대하여 $f(0) = 1$, $x \ne 0$에서
$$
f(x) = p\Bigl(\frac{\ln\lVert x \rVert}{\ln m}\Bigr)
$$
로 둔다. $f$는 $\lVert x \rVert \le 1$에서 $1$, $\lVert x \rVert \ge m$에서 $0$이고 연속미분가능하므로 $Jf \in \mathbf{H}^1$이다. $|p'| \le \frac32$이므로 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)에 의해
$$
\begin{aligned}
\tfrac12\lVert \mathsf{D}u \rVert^2 &\le \tfrac12 \cdot \frac{9}{4(\ln m)^2}\int_1^m\frac{2\pi r}{r^2}\,dr \\
&= \frac{9\pi}{4\ln m}
\end{aligned}
$$
이다. $m$이 크면 이 수는 작고 $B$에서 $f \ge \frac12$이다.

**7의 증명.** $u$가 고유공간에 든다고 하자. 실수값 $\varphi \in C_c^\infty(\mathbb{R})$에 대하여 $a(J\varphi, u) = E\langle J\varphi, u \rangle$의 켤레를 취하면 $\langle \mathsf{D}u, J\varphi' \rangle = -\langle 2(V - E)u, J\varphi \rangle$이므로 $\mathsf{D}u \in \mathbf{H}^1$이고 $\mathsf{D}\mathsf{D}u = 2(V - E)u$이다. 유계 열린구간마다 [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2), (5)를 실수부와 허수부에 쓰면 $u = J\psi$인 연속미분가능한 $\psi$가 있고, $\psi'$은 $\mathsf{D}u$의 연속함수이며
$$
\psi'(t) - \psi'(r) = \int_r^t2(V - E)\psi
$$
이다. 따라서 $V$가 연속인 점에서 $\psi'' = 2(V - E)\psi$이다.

거꾸로 $\psi$가 적은 조건을 만족한다고 하자. $r > 0$에서 $h(r) = |\psi(r)|^2 + |\psi(-r)|^2$으로 두면 $\int_0^\infty h < \infty$이고
$$
\begin{aligned}
h'(r) &= \int_{-r}^r(|\psi|^2)'' \\
&= 2\int_{-r}^r|\psi'|^2 \\
&\quad + 4\int_{-r}^r(V - E)|\psi|^2
\end{aligned}
$$
이다. 마지막 항은 유계이므로, $\int_{\mathbb{R}}|\psi'|^2 = \infty$이면 $h' \to \infty$이고 $h \to \infty$가 되어 모순이다. 따라서 $\psi' \in \mathcal{R}^2(\mathbb{R}; \mathbb{C})$이고 $u = J\psi \in \mathbf{H}^1$, $\mathsf{D}u = J\psi'$이다. $\psi'$은 연속이고 유계 구간마다 유한 개의 점을 빼고 연속미분가능하며 도함수 $2(V - E)\psi$가 제곱해서 적분할 수 있으므로, [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (i)에 의해 $\mathsf{D}\mathsf{D}u = 2(V - E)u$이다. $\mathbf{H}^1_0(\mathbb{R}; \mathbb{C}) = \mathbf{H}^1$에서의 부분적분(복소수값 𝐋² 과 소볼레프 공간의 (5)의 (ii), (6)의 (ii))으로 $\frac12\langle \mathsf{D}v, \mathsf{D}u \rangle = -\langle v, (V - E)u \rangle$이고, 이것이 $a(v, u) = E\langle v, u \rangle$이다.
:::

## 예시와 반례

:::example[깊은 퍼텐셜은 더 많이 묶는다]
두 퍼텐셜이 $V \le W$이면 $q_V \le q_W$입니다. 그래서 (3)에서 $N(V) \ge N(W)$이고, $W$의 $k$째 음의 고윳값이 있으면 $V$에도 있으며 (5)에서 $E_k(V) \le E_k(W)$입니다. 풀 수 없는 퍼텐셜을 조각마다 상수인 퍼텐셜 둘 사이에 끼우면 묶인 상태의 수를 위아래에서 누를 수 있습니다.
:::

:::example[시험함수로 바닥 상태를 누르기]
$n = 1$이고 $V(x) = -e^{-|x|}$라 합시다. $u = J(\sqrt\varepsilon e^{-\varepsilon|x|})$는 노름이 $1$이고
$$
q_V(u) = \frac{\varepsilon^2}{2} - \frac{2\varepsilon}{1 + 2\varepsilon}
$$
입니다. $\varepsilon = \frac12$에서 가장 작아서 $-\frac38$입니다. (4)에 의해 바닥 상태의 에너지는 $-0.375$ 이하입니다. 차분으로 계산한 값은 약 $-0.4086$입니다.
:::

:::example[작용소의 고윳값으로 세기]
$n = 1$이고 $V(x) = -3(\cosh x)^{-2}$이면 음의 고윳값은 $-2$와 $-\frac12$입니다. 곧 $s = 2$와 $s = 1$입니다. $K_s$의 고윳값을 수치로 구하면 $1$ 이상인 것이 $s = 0.9$에서 둘($3.509$, $1.089$), $s = 1.1$에서 하나($2.598$), $s = 2.1$에서 없습니다(가장 큰 것이 $0.922$). $s$가 $1$과 $2$를 지날 때마다 하나씩 줄어듭니다.
:::

:::counterexample[멀리서 0으로 가지 않으면]
$V$가 상수 $-1$이면 $q_V(u) = \frac12\lVert \mathsf{D}u \rVert^2 - \lVert u \rVert^2$입니다. 넓게 퍼진 함수를 쓰면 하한은 $E_0 = -1 < 0$이지만, $q_V(u) = -\lVert u \rVert^2$이려면 $\mathsf{D}u = 0$, 곧 $u = 0$이어야 합니다. 하한에 이르는 상태가 없으므로 (4)에서 $V(x) \to 0$을 뺄 수 없습니다.
:::

:::counterexample[천천히 0으로 가는 퍼텐셜은 무한히 많이 묶는다]
$n = 1$이고 $V(x) = -\frac{1}{1 + |x|}$이면 $N(V) = \infty$입니다. $(1, 2)$ 안의 콤팩트 집합 밖에서 $0$인 매끄러운 $\varphi \ne 0$을 잡고 $\varphi_m(x) = \varphi(2^{-m}x)$라 합시다. 운동에너지는 $2^{-m}$의 상수배이고, $\int|V||\varphi_m|^2$은 $m \to \infty$에서 $\int\frac{|\varphi(y)|^2}{y}dy > 0$으로 갑니다. 그러므로 $m$이 크면 $q_V(J\varphi_m) < 0$입니다. 이 함수들은 서로 겹치지 않아 그 일차결합에서도 $q_V < 0$입니다.
:::

## 확인 질문

:::check[어디서나 0 이상인 퍼텐셜에서는 (3)이 무엇을 말합니까?]
모든 $u \ne 0$에서 $q_V(u) \ge 0$이므로 $N(V) = 0$이고 음의 고윳값이 없습니다. $V = 0$이면 $K_s$는 영사상입니다.
:::

:::check[(6)의 시험함수를 3차원에서도 쓸 수 있습니까?]
쓸 수 없습니다. $n = 3$에서 $f(x) = p\bigl(\frac{\ln\lVert x \rVert}{\ln m}\bigr)$의 운동에너지에는 $\int_1^m\frac{r^2}{r^2}dr$이 나타나 $m$이 커질 때 작아지지 않습니다. 이것만으로 3차원의 얕은 우물이 묶지 못한다는 결론이 나오지는 않고, (6)의 증명이 그대로 옮겨지지 않는다는 것만 알 수 있습니다.
:::
