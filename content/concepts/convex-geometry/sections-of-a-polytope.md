---
title: 다포체의 초평면 단면
title_en: Hyperplane Sections of a Polytope
aliases: [다포체의 단면, 초평면으로 자른 다포체, 단면의 면, hyperplane section, section of a polytope, faces of a section]
kind: lemma
field: convex-geometry
msc: ["52B05", "52B11"]
level: undergrad
summary: "다포체 위에서 상수가 아닌 일차함수의 값이 s 인 점들로 만든 단면은 차원이 더 작은 다포체이다. 단면의 공집합이 아닌 면은 상대 내부가 초평면과 만나는 면을 초평면으로 자른 것과 일대일이고, 그 차원은 일차함수가 상수인 면에서는 그대로, 상수가 아닌 면에서는 하나 줄어든다."
requires: [linear-map, kernel-and-range, rank-nullity-theorem, dimension-of-subspace, standard-inner-product, convex-hull-of-a-set, direction-space-of-a-convex-set, maximum-at-an-extreme-point, half-space, polyhedron, polytope, face-of-a-polytope, faces-by-active-inequalities, relative-interior-of-a-polytope, polytope-face-examples]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, 'Faces' 의 목록, p.83; 'The face lattice', p.84"
    checked: original
    note: "출처 p.83 은 다포체가 면들의 상대 내부의 서로소인 합집합이라는 것을 증명 없이 적는다. (2)의 증명이 이 사실을 단면과 원래의 다포체에 함께 쓴다. p.84 는 꼭짓점 하나를 나머지 꼭짓점과 가르는 초평면으로 자른 단면 P ∩ H 를 그 꼭짓점의 face figure 로 드는데, 단면의 면이 무엇인지는 그 자리에서 증명하지 않는다. 이 항목은 초평면이 꼭짓점을 지나는 경우와 받치는 경우까지 함께 다룬다."
  - ref: hol-light-polyhedra-and-pick
    loc: "EULER_POINCARE_LEMMA 의 증명, 100/polyhedron.ml:1827–1835"
    checked: original
    note: "형식 증명은 다포체 p 를 밑으로 하는 뿔 s 의 면 f 를 첫째 좌표가 1 인 초평면으로 자른 것이 p 의 면이라는 것을 라이브러리의 정리 FACE_OF_SLICE 에서 얻는다. (2)의 (i)과 같은 꼴의 사실이다. 이 항목은 다포체를 자르고, 부등식의 등호를 견주어 증명한다."
  - ref: gallier-convex-sets
    loc: "4.1 절, Proposition 4.5 뒤의 문단, p.49"
    checked: original
    note: "출처는 유계인 다면체 A 와 만나는 초평면 H 에 대하여 H ∩ A 도 유계인 다면체이고 그 패싯이 A 의 패싯 F 에 대한 H ∩ F 꼴이라고 증명 없이 적는다. (2)를 단면의 패싯에 쓴 것과 이어진다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$를 준다. $P \subseteq \mathbb{R}^n$은 [[polytope|다포체]]이고, 면과 그 차원은 [[face-of-a-polytope|다포체의 면]]의 것, $\operatorname{relint}$는 [[relative-interior-of-a-polytope|상대 내부]]이다. $c \in \mathbb{R}^n$이고 $\ell(x) = \langle c, x \rangle$라 하자. $\ell$이 $P$ 위에서 상수가 아니라고 하자.

$F$가 $P$의 공집합이 아닌 면이면 $F$는 다포체이므로 $\ell$은 $F$ 위에서 최솟값과 최댓값을 갖는다. 이 두 값을 $m_F$, $M_F$로 쓴다. $\ell$이 $F$ 위에서 상수인 것은 정확히 $m_F = M_F$일 때이다. 가정에 의해 $m_P < M_P$이다.

$s$가 $m_P \le s \le M_P$인 실수라 하고
$$
\begin{aligned}
H &= \{x \in \mathbb{R}^n : \ell(x) = s\}, \\
Q &= P \cap H
\end{aligned}
$$
로 두자. $c \ne 0$이므로 $H$는 [[half-space|초평면]]이다. $Q$를 $P$의 **단면**(section)이라 한다. $\operatorname{relint} F \cap H \ne \emptyset$인 $P$의 공집합이 아닌 면 $F$ 전체의 집합을 $\mathcal{W}$라 하자. 다음이 성립한다.

1. (단면은 다포체이다) $Q$는 다포체이고 $\dim Q < \dim P$이다.
2. (단면의 면)
   - (i) $F$가 $P$의 면이면 $F \cap H$는 $Q$의 면이다. $F \cap H$는 공집합일 수 있다.
   - (ii) $F$를 $F \cap H$로 보내는 함수는 $\mathcal{W}$에서 $Q$의 공집합이 아닌 면 전체의 집합으로의 전단사이다. $F, G \in \mathcal{W}$이면, $F \subseteq G$인 것은 정확히 $F \cap H \subseteq G \cap H$일 때이다.
   - (iii) $F \in \mathcal{W}$이면 $\operatorname{relint}(F \cap H) = \operatorname{relint} F \cap H$이다.
3. (차원) $F \in \mathcal{W}$라 하자. $\ell$이 $F$ 위에서 상수이면 $F \cap H = F$이고 $\dim(F \cap H) = \dim F$이다. $\ell$이 $F$ 위에서 상수가 아니면 $\dim(F \cap H) = \dim F - 1$이다.
4. (상대 내부가 초평면과 만나는 면) $F$가 $P$의 공집합이 아닌 면이라 하자. $\ell$이 $F$ 위에서 상수이면, $F \in \mathcal{W}$인 것은 정확히 그 상수가 $s$일 때이다. $\ell$이 $F$ 위에서 상수가 아니면, $F \in \mathcal{W}$인 것은 정확히 $m_F < s < M_F$일 때이다. 특히 $m_P < s < M_P$이면 $P \in \mathcal{W}$이고 $\dim Q = \dim P - 1$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$. $P \subseteq \mathbb{R}^n$ is a polytope, faces and their dimensions are those of the entry on faces of a polytope, and $\operatorname{relint}$ is the relative interior. Let $c \in \mathbb{R}^n$ and $\ell(x) = \langle c, x \rangle$. Suppose that $\ell$ is not constant on $P$.

If $F$ is a nonempty face of $P$, then $F$ is a polytope, so $\ell$ has a minimum and a maximum on $F$. These two values are written $m_F$, $M_F$. $\ell$ is constant on $F$ exactly when $m_F = M_F$. By assumption $m_P < M_P$.

Let $s$ be a real number with $m_P \le s \le M_P$, and put
$$
\begin{aligned}
H &= \{x \in \mathbb{R}^n : \ell(x) = s\}, \\
Q &= P \cap H.
\end{aligned}
$$
Since $c \ne 0$, $H$ is a hyperplane. $Q$ is called a **section** of $P$. Let $\mathcal{W}$ be the set of all nonempty faces $F$ of $P$ with $\operatorname{relint} F \cap H \ne \emptyset$. The following hold.

1. (A section is a polytope) $Q$ is a polytope and $\dim Q < \dim P$.
2. (Faces of a section)
   - (i) If $F$ is a face of $P$, then $F \cap H$ is a face of $Q$. $F \cap H$ may be empty.
   - (ii) The function sending $F$ to $F \cap H$ is a bijection from $\mathcal{W}$ to the set of all nonempty faces of $Q$. If $F, G \in \mathcal{W}$, then $F \subseteq G$ exactly when $F \cap H \subseteq G \cap H$.
   - (iii) If $F \in \mathcal{W}$, then $\operatorname{relint}(F \cap H) = \operatorname{relint} F \cap H$.
3. (Dimension) Let $F \in \mathcal{W}$. If $\ell$ is constant on $F$, then $F \cap H = F$ and $\dim(F \cap H) = \dim F$. If $\ell$ is not constant on $F$, then $\dim(F \cap H) = \dim F - 1$.
4. (Faces whose relative interior meets the hyperplane) Let $F$ be a nonempty face of $P$. If $\ell$ is constant on $F$, then $F \in \mathcal{W}$ exactly when that constant is $s$. If $\ell$ is not constant on $F$, then $F \in \mathcal{W}$ exactly when $m_F < s < M_F$. In particular, if $m_P < s < M_P$, then $P \in \mathcal{W}$ and $\dim Q = \dim P - 1$.
:::

## 직관

두부 한 모를 칼로 자르면 자른 자리에 다각형이 나옵니다. 그 다각형의 변은 두부의 넓은 면이 칼에 잘린 자국이고, 꼭짓점은 두부의 모서리가 칼에 잘린 자국입니다. 잘린 것은 저마다 차원이 하나씩 줄었습니다. (2)와 (3)은 이 관찰을 모든 차원에서 말한 것입니다.

칼이 두부의 꼭짓점을 지나면 조심해야 합니다. 그 꼭짓점은 잘리지 않고 통째로 단면에 남으므로 차원이 줄지 않습니다. 또 그 꼭짓점을 끝점으로 하는 모서리가 칼과 끝점에서만 만나면, 모서리의 자국은 꼭짓점의 자국과 같은 점입니다. 같은 점을 두 번 세지 않으려면 어느 면의 자국인지를 하나로 정해야 합니다. 상대 내부가 칼과 만나는 면만 세면 됩니다. 단면의 점은 저마다 $P$의 정확히 한 면의 상대 내부에 들기 때문입니다.

$s = M_P$이면 $H$는 $P$를 자르지 않고 받칩니다. 이때 $Q$는 면 $\operatorname{Fc}_P(c)$이고, (4)에 의해 $\mathcal{W}$는 $\ell$의 값이 줄곧 $M_P$인 면, 곧 $Q$에 포함되는 공집합이 아닌 면 전체입니다. $\ell$이 상수가 아닌 면에서 $m_F < M_P < M_F$일 수는 없기 때문입니다. $s = m_P$일 때도 $-c$를 쓰면 같습니다.

## 증명

:::idea
$P$를 정하는 부등식에 $\ell(x) = s$를 부등식 두 개로 나누어 더하면 $Q$를 정하는 부등식이 된다. 더한 두 부등식은 $Q$의 모든 점에서 등호이다. 그래서 $Q$의 점 $x$를 품는 $Q$의 가장 작은 면은 $x$를 품는 $P$의 가장 작은 면을 $H$로 자른 것이다. 면과 상대 내부의 점의 대응이 나머지를 준다.
:::

:::hint
$x \in Q$에서 등호인 부등식의 번호를 $P$의 목록과 $Q$의 목록에서 각각 구해 견주어 봅니다.
:::

:::hint
(3)에서는 [[faces-by-active-inequalities|등호로 정하는 면]]의 (6)으로 $\operatorname{Dir}(F \cap H)$를 적습니다.
:::

:::hint
(4)에서는 $\operatorname{relint} F$의 점 하나에서 시작해, $\ell$의 값이 $M_F$나 $m_F$인 점 쪽으로 움직입니다.
:::

:::proof
**준비.** 다포체의 (1)의 (i)에 의해 $r_1, \dots, r_m \in \mathbb{R}^n$과 실수 $b_1, \dots, b_m$이 있어 $P$는 모든 $j \in \{1, \dots, m\}$에서 $\langle r_j, x \rangle \le b_j$인 $x$ 전체의 집합이다. $r_{m+1} = c$, $b_{m+1} = s$, $r_{m+2} = -c$, $b_{m+2} = -s$로 두면 $Q$는 모든 $j \in \{1, \dots, m + 2\}$에서 $\langle r_j, x \rangle \le b_j$인 $x$ 전체의 집합이다.

**(1)의 증명.** [[maximum-at-an-extreme-point|극점에서의 최댓값]]의 (3)에 의해 $\ell(p) = m_P$, $\ell(q) = M_P$인 $p, q \in P$가 있다. $\ell$은 선분 위에서 값을 볼록 결합으로 옮기므로, $t = (s - m_P)/(M_P - m_P)$이면 $0 \le t \le 1$이고 $\ell((1 - t)p + tq) = s$이다. $P$는 볼록이므로 이 점은 $Q$에 든다. 따라서 $Q \ne \emptyset$이다. 준비에 의해 $Q$는 [[polyhedron|다면체]]이고 $Q = P \cap Q$이므로, 다포체의 (5)에 의해 $Q$는 다포체이다.

$x, y \in Q$이면 $\langle c, x - y \rangle = 0$이므로 $\operatorname{Dir} Q$의 모든 원소는 $c$와의 내적이 $0$이다. [[direction-space-of-a-convex-set|방향공간과 차원]]의 (2)의 (i)에 의해 $\operatorname{Dir} Q \subseteq \operatorname{Dir} P$이다. $q - p \in \operatorname{Dir} P$이고 $\langle c, q - p \rangle > 0$이므로 $\operatorname{Dir} Q \ne \operatorname{Dir} P$이다. [[dimension-of-subspace|부분공간의 차원]]의 5에 의해 $\dim Q < \dim P$이다.

**등호의 번호.** 공집합이 아닌 $X \subseteq P$에 대하여 $I(X)$를 $r_1, \dots, r_m$으로 정한 $P$의 등호 번호의 집합이라 하고, 공집합이 아닌 $X \subseteq Q$에 대하여 $I_Q(X)$를 $r_1, \dots, r_{m+2}$로 정한 $Q$의 것이라 하자. 번호 $m + 1$, $m + 2$의 부등식은 $Q$의 모든 점에서 등호이므로
$$
I_Q(X) = I(X) \cup \{m + 1, m + 2\}
$$
이다. 이 식을 (가)라 하자. 한 점 $x$에 대해서는 $I(x) = I(\{x\})$, $I_Q(x) = I_Q(\{x\})$로 쓴다.

$x \in Q$라 하고, $x$를 품는 $P$의 가장 작은 면을 $F_x$, $x$를 품는 $Q$의 가장 작은 면을 $G_x$라 하자. 등호로 정하는 면의 (3)의 (ii)에 의해 두 면이 있고, $F_x$는 모든 $j \in I(x)$에서 $\langle r_j, y \rangle = b_j$인 $y \in P$ 전체, $G_x$는 모든 $j \in I_Q(x)$에서 $\langle r_j, y \rangle = b_j$인 $y \in Q$ 전체이다. (가)에 의해
$$
G_x = F_x \cap H
$$
이다. 이 식을 (나)라 하자. 또 상대 내부의 (4)에 의해, $P$의 공집합이 아닌 면 $F$에 대하여 $x \in \operatorname{relint} F$인 것은 정확히 $F = F_x$일 때이고, $Q$의 공집합이 아닌 면 $G$에 대하여 $x \in \operatorname{relint} G$인 것은 정확히 $G = G_x$일 때이다. 이것을 (다)라 하자. $x \in \operatorname{relint} F_x \cap H$이므로 $F_x \in \mathcal{W}$이다.

**(2)의 증명.** (i) $F \cap H = \emptyset$이면 이것은 $Q$의 면이다. $F \cap H \ne \emptyset$이라 하자. 등호로 정하는 면의 (2)에 의해 $F$는 모든 $j \in I(F)$에서 $\langle r_j, y \rangle = b_j$인 $y \in P$ 전체이다. 따라서 $F \cap H$는 같은 등식을 만족하는 $y \in Q$ 전체이고, 같은 항목의 (1)에 의해 $Q$의 면이다.

(ii) $F \in \mathcal{W}$이면 $F \cap H$는 공집합이 아니고 (i)에 의해 $Q$의 면이다. $G$가 $Q$의 공집합이 아닌 면이라 하자. 상대 내부의 (2)에 의해 $x \in \operatorname{relint} G$가 있고, (다)와 (나)에 의해 $G = G_x = F_x \cap H$이며 $F_x \in \mathcal{W}$이다. 따라서 주어진 함수는 전사이다.

$F, G \in \mathcal{W}$이고 $F \cap H \subseteq G \cap H$라 하자. $x \in \operatorname{relint} F \cap H$를 잡으면 (다)에 의해 $F = F_x$이다. $x \in G$이고 $F_x$는 $x$를 품는 가장 작은 면이므로 $F \subseteq G$이다. $F \subseteq G$이면 $F \cap H \subseteq G \cap H$인 것은 분명하다. 이제 $F \cap H = G \cap H$이면 $F \subseteq G$이고 $G \subseteq F$이므로 $F = G$이다. 곧 주어진 함수는 단사이다.

(iii) $F \in \mathcal{W}$이고 $x \in Q$라 하자. $x \in \operatorname{relint} F$이면 $F = F_x$이므로 (나)에 의해 $F \cap H = G_x$이고, (다)에 의해 $x \in \operatorname{relint}(F \cap H)$이다. 거꾸로 $x \in \operatorname{relint}(F \cap H)$이면 (다)와 (나)에 의해 $F \cap H = G_x = F_x \cap H$이다. $F$와 $F_x$는 모두 $\mathcal{W}$의 원소이므로 (ii)의 단사에 의해 $F = F_x$이고, $x \in \operatorname{relint} F$이다.

**(3)의 증명.** $F \in \mathcal{W}$이고 $x \in \operatorname{relint} F \cap H$라 하자. $\ell$이 $F$ 위에서 상수이면 그 상수는 $\ell(x) = s$이므로 $F \cap H = F$이다. $\ell$이 $F$ 위에서 상수가 아니라고 하자. (iii)에 의해 $x \in \operatorname{relint}(F \cap H)$이다. 상대 내부의 (4)에 의해 $I(x) = I(F)$이고 $I_Q(x) = I_Q(F \cap H)$이므로, (가)에 의해 $I_Q(F \cap H) = I(F) \cup \{m + 1, m + 2\}$이다. 등호로 정하는 면의 (6)을 $P$의 면 $F$와 $Q$의 면 $F \cap H$에 쓰면
$$
\begin{aligned}
&\operatorname{Dir}(F \cap H) \\
&\quad = \{d \in \operatorname{Dir} F : \langle c, d \rangle = 0\}
\end{aligned}
$$
이다. 오른쪽은 $d$를 $\langle c, d \rangle$로 보내는 [[linear-map|선형사상]] $T : \operatorname{Dir} F \to \mathbb{R}$의 [[kernel-and-range|핵]]이다. $\ell(y) \ne \ell(z)$인 $y, z \in F$가 있고 $y - z \in \operatorname{Dir} F$이므로 $T \ne 0$이다. $\operatorname{Ran} T$는 $\{0\}$이 아닌 $\mathbb{R}$의 부분공간이므로 $\mathbb{R}$이고 차원이 $1$이다. [[rank-nullity-theorem|차원 정리]]에 의해 $\dim(F \cap H) = \dim F - 1$이다.

**(4)의 증명.** $\ell$이 $F$ 위에서 상수이면 그 상수가 $s$일 때 $\operatorname{relint} F \cap H = \operatorname{relint} F \ne \emptyset$이고, $s$가 아닐 때 $F \cap H = \emptyset$이다.

$\ell$이 $F$ 위에서 상수가 아니라고 하자. $x \in \operatorname{relint} F$이고 $\ell(x) = s$라 하자. $\operatorname{Fc}_F(c)$는 $\ell$의 값이 $M_F$인 $F$의 점 전체이고, 공집합도 $F$도 아니므로 $F$의 진면이다. $x$는 $F$의 진면에 들지 않으므로 $s < M_F$이다. $\operatorname{Fc}_F(-c)$는 $\ell$의 값이 $m_F$인 $F$의 점 전체이고 마찬가지로 $F$의 진면이므로 $m_F < s$이다.

거꾸로 $m_F < s < M_F$라 하자. $z \in \operatorname{relint} F$를 잡는다. $\ell(z) = s$이면 $F \in \mathcal{W}$이다. $\ell(z) < s$이면 $\ell(q) = M_F$인 $q \in F$를 잡고 $\varepsilon = (M_F - s)/(M_F - \ell(z))$로 둔다. $0 < \varepsilon < 1$이고
$$
\begin{aligned}
&\ell((1 - \varepsilon)q + \varepsilon z) \\
&\quad = M_F - \varepsilon(M_F - \ell(z)) = s
\end{aligned}
$$
이다. 상대 내부의 (5)의 (i)에 의해 이 점은 $\operatorname{relint} F$에 든다. $\ell(z) > s$이면 $\ell(p) = m_F$인 $p \in F$를 잡고 $\varepsilon = (s - m_F)/(\ell(z) - m_F)$로 둔다. $0 < \varepsilon < 1$이고 $\ell((1 - \varepsilon)p + \varepsilon z) = m_F + \varepsilon(\ell(z) - m_F) = s$이며, 이 점도 $\operatorname{relint} F$에 든다. 따라서 $F \in \mathcal{W}$이다.

$m_P < s < M_P$이면 $F = P$에 이 결과와 (3)을 써서 마지막 문장을 얻는다. $P \cap H = Q$이기 때문이다.
:::

## 예시와 반례

:::example[정육면체를 비스듬히 자르기]
$P = [0, 1]^3$이고 $\ell(x) = x_1 + x_2 + x_3$이라 합시다. $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]]입니다. [[polytope-face-examples|정육면체의 면]]은 좌표마다 $0$, $1$, $\ast$ 가운데 하나를 정해 얻습니다. $1$이 $u$개, $\ast$가 $k$개인 면은 차원이 $k$이고 $m_F = u$, $M_F = u + k$입니다.

- $s = \tfrac{3}{2}$이면 $\mathcal{W}$에 드는 것은 $u = 1$인 모서리 여섯 개, 모든 $2$차원 면 여섯 개, 그리고 $P$입니다. 단면은 꼭짓점이 여섯, 모서리가 여섯인 육각형입니다.
- $s = 1$이면 $\ell$의 값이 $1$인 꼭짓점 $e_1$, $e_2$, $e_3$과 $u = 0$인 $2$차원 면 세 개, 그리고 $P$입니다. 단면은 삼각형 $\operatorname{conv}\{e_1, e_2, e_3\}$입니다. $m_F < 1 < M_F$인 모서리는 없습니다.
- $s = 0$이면 꼭짓점 $(0, 0, 0)$ 하나뿐이고, 단면은 그 점입니다.
:::

:::counterexample[상대 내부의 조건을 뺀 경우]
앞의 예에서 $s = 1$이라 합시다. 모서리 $F = \operatorname{conv}\{(1, 0, 0), (1, 1, 0)\}$은 $H$와 $(1, 0, 0)$에서만 만납니다. $F$는 꼭짓점 $\{(1, 0, 0)\}$과 다른 면이지만 $H$로 자르면 같은 집합 $\{(1, 0, 0)\}$이 됩니다. $H$와 만나는 면 전체로 넓히면 (2)의 (ii)의 함수는 단사가 아닙니다. $m_F = s$이므로 $F \notin \mathcal{W}$입니다.
:::

:::counterexample[다포체 위에서 상수인 일차함수]
$P = \operatorname{conv}\{(0, 0), (2, 0)\} \subseteq \mathbb{R}^2$이고 $c = (0, 1)$, $s = 0$이면 $\ell$은 $P$ 위에서 상수 $0$입니다. $H$는 초평면이지만 $P \cap H = P$이므로 차원이 줄지 않습니다. (1)에는 $\ell$이 $P$ 위에서 상수가 아니라는 가정이 필요합니다.
:::

## 확인 질문

:::check[사면체의 단면]
$P \subseteq \mathbb{R}^3$이 꼭짓점이 넷인 $3$차원 다포체이고, 평면 $H$가 $P$와 만나지만 $P$의 꼭짓점은 지나지 않습니다. 단면 $P \cap H$의 꼭짓점은 몇 개일 수 있습니까?

---

$3$개이거나 $4$개입니다. $H$를 $\ell(x) = s$로 적습니다. [[polytope|다포체]]의 (3)의 (ii)에 의해 $P$는 기하적 단체이고, [[polytope-face-examples|단체의 면]]에 의해 두 꼭짓점마다 그 둘을 잇는 모서리가 있습니다. $H$가 꼭짓점을 지나지 않으므로 $\ell$의 값이 $s$로 일정한 면은 없습니다. 따라서 (3)에 의해 단면의 꼭짓점은 $m_F < s < M_F$인 모서리 $F$에서만 나오고, 그런 모서리는 두 끝점이 $H$의 서로 다른 쪽에 있는 것입니다. $P$가 $H$와 만나므로 한쪽에 몰려 있을 수는 없고, 네 꼭짓점은 $1$개와 $3$개로 나뉘거나 $2$개와 $2$개로 나뉩니다. 모서리는 각각 $1 \cdot 3 = 3$개, $2 \cdot 2 = 4$개입니다. $[0, 1]^3$의 꼭짓점 $0$, $e_1$, $e_2$, $e_3$으로 된 사면체를 $x_1 = \tfrac{1}{2}$과 $x_1 + x_2 = \tfrac{1}{2}$로 자르면 두 경우가 모두 나옵니다.
:::

:::check[한 점으로 된 단면]
$\dim P \ge 2$이고 단면 $Q$가 한 점 $\{x\}$입니다. $x$는 $P$의 꼭짓점입니까?

---

꼭짓점입니다. $m_P < s < M_P$이면 (4)에 의해 $\dim Q = \dim P - 1 \ge 1$이므로 $Q$는 한 점이 아닙니다. 따라서 $s$는 $m_P$나 $M_P$이고, $Q$는 $\operatorname{Fc}_P(-c)$나 $\operatorname{Fc}_P(c)$입니다. 이것은 $P$의 면이고 차원이 $0$입니다. $\dim P = 1$이면 선분의 안쪽 점도 단면이 될 수 있습니다.
:::
