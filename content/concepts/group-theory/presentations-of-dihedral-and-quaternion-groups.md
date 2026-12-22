---
title: 이면체군과 사원수군의 표시
title_en: Presentations of the Dihedral and Quaternion Groups
aliases: [이면체군의 표시, 사원수군의 표시, 삼차 대칭군의 표시, presentation of the dihedral group, presentation of the quaternion group, presentation of S3]
kind: proposition
field: group-theory
msc: ["20F05"]
level: undergrad
summary: 두 원소 x, y 로 생성된 군에서 yxy⁻¹ = x⁻¹ 이고 y² 이 x 의 거듭제곱이면 모든 원소가 xᵏ 나 xᵏy 꼴이다. 이 셈과 실제 군으로 가는 준동형을 함께 써서 이면체군 Dₙ (n ≥ 3) 의 두 가지 표시와 사원수군 Q₈ 의 표시를 증명하고, n 이 1, 2 일 때 같은 꼴의 표시가 주는 군도 정한다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, congruence-modulo-n, division-theorem, group, group-basic-properties, number-groups, integers-modulo-n, power-in-a-group, laws-of-exponents, subgroup, subgroup-criteria, cyclic-subgroup, order-of-an-element, group-homomorphism, group-isomorphism, homomorphism-kernel-and-image, subgroup-generated-by-a-subset, external-direct-product, symmetric-group, cycle-permutation, dihedral-group, recognizing-dihedral-group, quaternion-group, free-group, universal-property-of-free-groups, normal-closure, group-presentation, changing-a-presentation, presentations-of-abelian-group-examples]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Presentations 절의 소절 What is a Presentation?, Definition 'Presentation' (def-presentation) 뒤의 둘째 예, source/main.ptx:6555–6562; Dihedral Groups 절의 소절 Dihedral Groups, Proposition 'Order of D₂ₙ' (thm-d2n-order), source/main.ptx:2409–2455; Qualifying Exams 부록, May 2022 절의 Section I: Group Theory 소절, Problem 2, source/main.ptx:24038–24099"
    checked: original
    note: "출처의 예는 정 n 각형의 대칭의 군을 생성원 r, s 와 관계 s², rⁿ, srsr 로 정한 표시로 적고 증명은 적지 않는다. (3)의 꼴 가운데 (ba)² = 1 을 쓰는 것과 같은 표시이다. Proposition thm-d2n-order 는 모든 원소가 rʲ 나 rʲs 이고 원소가 2n 개라는 것을 기하로 보인다. Problem 2 의 풀이는 a³ = b⁹ = 1, bab⁻¹ = a² 로 정한 표시를 원소가 27 개인 비아벨군의 표시라고 적는데(24092), 반례 '어림보다 작은 군'에서 계산하듯이 이 표시로 정한 군은 원소가 9 개인 순환군이다."
  - ref: judson-abstract-algebra
    loc: "5.2절 Dihedral Groups, Theorem 5.21, p. 66–67"
    checked: original
    note: "출처의 정리는 n ≥ 3 일 때 이면체군이 위수가 n 인 r 와 위수가 2 인 s 의 곱 전체로 이루어지고 srs = r⁻¹ 이라는 것이다. 자유군과 표시로 말하지는 않는다. (1)의 셈과 (2)의 관계가 이것에 해당한다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절의 Example 7.20, p. 26"
    checked: original
    note: "출처는 제곱이 1 인 두 생성원으로 정한 군을 (ab)³ 이 생성하는 부분군으로 나눈 몫이 위수가 6 인 이면체군이고 세 원소의 대칭군과 동형이라고 적는다. (5)에서 n = 3 인 경우에 해당한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
표시 $\langle S \mid R \rangle$과 류 $\overline{g}$, 관계 "$u = v$", "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이고, $\langle X \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]], $\langle x \rangle$는 [[cyclic-subgroup|순환 부분군]]의 것이다. $D_n$($n \ge 3$)과 그 원소 $r$, $s$는 [[dihedral-group|이면체군]]의 것이고, $Q_8$은 [[quaternion-group|사원수군]]의 것이다. $\mathbb{Z}_n$은 덧셈군 $(\mathbb{Z}_n, +)$이고([[number-groups|수로 이루어진 군]]), $\mathbb{Z}_2 \times \mathbb{Z}_2$는 [[external-direct-product|두 군의 직곱]]이다.

1. (많아야 몇 개) $G$가 군이고 $e$가 그 항등원이며, $x, y \in G$가 $G = \langle \{x, y\} \rangle$, $yxy^{-1} = x^{-1}$, $y^2 \in \langle x \rangle$를 만족한다고 하자. 그러면 $G$의 모든 원소는 어떤 정수 $k$에 대한 $x^k$이거나 $x^k y$이다. 또 $n$이 자연수이고 $x^n = e$이면, $G$의 모든 원소는 $0 \le k \le n - 1$인 정수 $k$에 대한 $x^k$이거나 $x^k y$이고, 따라서 $G$는 유한군이며 $|G| \le 2n$이다.

아래 (2)–(5)에서, $0$ 이상인 정수 $n$에 대하여
$$
\begin{aligned}
P_n = \langle a, b \mid{} &a^n = 1,\ b^2 = 1, \\
&bab^{-1} = a^{-1} \rangle
\end{aligned}
$$
이라 하자. $n = 0$이면 $a^0 = \varepsilon$이므로 첫 관계는 없는 것과 같다.

2. (이면체군) $n \ge 3$이면 $D_n$은 $a$에서 $r$, $b$에서 $s$를 값으로 하는 함수로 표시 $P_n$을 갖는다.
3. (같은 군을 주는 관계) $n$이 $0$ 이상인 정수이면, $P_n$의 관계 "$bab^{-1} = a^{-1}$"을 "$(ab)^2 = 1$"로 바꾸거나 "$(ba)^2 = 1$"로 바꾸어도 같은 군이다.
4. ($n$이 $1$, $2$인 경우)
   - (i) $\mathbb{Z}_2$는 $a$에서 $[0]$, $b$에서 $[1]$을 값으로 하는 함수로 표시 $P_1$을 갖는다.
   - (ii) $\mathbb{Z}_2 \times \mathbb{Z}_2$는 $a$에서 $([1], [0])$, $b$에서 $([0], [1])$을 값으로 하는 함수로 표시 $P_2$를 갖는다.
   - (iii) 따라서 모든 자연수 $n$에서 $P_n$은 원소가 정확히 $2n$개인 군이고, 그 원소는 $0 \le k \le n - 1$인 정수 $k$에 대한 $\overline{a}^{\,k}$과 $\overline{a}^{\,k}\,\overline{b}$이다. 이 사이트는 $P_1$과 $P_2$를 이면체군이라 부르지 않는다.
5. (제곱이 $1$인 두 생성원) $n$이 $0$ 이상인 정수라 하자. $\overline{c}$를 $\overline{ab}$로, $\overline{d}$를 $\overline{b}$로 보내는 동형사상
   $$
   \begin{aligned}
   &\langle c, d \mid c^2 = 1,\ d^2 = 1, \\
   &\qquad (cd)^n = 1 \rangle \to P_n
   \end{aligned}
   $$
   이 정확히 하나 있고, 그 역은 $\overline{a}$를 $\overline{cd}$로, $\overline{b}$를 $\overline{d}$로 보낸다. 따라서 $n \ge 3$이면 $D_n$은 $c$에서 $rs$, $d$에서 $s$를 값으로 하는 함수로 왼쪽의 표시를 갖는다. 또 [[symmetric-group|대칭군]] $S_3$은 $c$에서 $(1\ 3)$, $d$에서 $(1\ 2)$를 값으로 하는 함수로 $n = 3$인 왼쪽의 표시를 갖는다.
6. (사원수군) 다음 두 군은 같은 군이다.
   $$
   \begin{gathered}
   \begin{aligned}
   \langle x, y \mid{} &x^4 = 1,\ y^2 = x^2, \\
   &yxy^{-1} = x^{-1} \rangle,
   \end{aligned} \\
   \langle x, y \mid y^2 = x^2,\ yxy^{-1} = x^{-1} \rangle
   \end{gathered}
   $$
   $Q_8$은 생성원 $x$, $y$에서 각각 사원수군 항목의 치환 $a$, $b$를 값으로 하는 함수로 이 표시를 갖는다.
:::

:::english
The presentation $\langle S \mid R \rangle$, the class $\overline{g}$, a relation "$u = v$" and "has a presentation via $\varphi$" are as in the entry on groups given by generators and relations; $\langle X \rangle$ is the subgroup generated by a subset and $\langle x \rangle$ the cyclic subgroup. $D_n$ ($n \ge 3$) and its elements $r$, $s$ are as in the entry on dihedral groups, and $Q_8$ is as in the entry on the quaternion group. $\mathbb{Z}_n$ is the additive group $(\mathbb{Z}_n, +)$, and $\mathbb{Z}_2 \times \mathbb{Z}_2$ is the direct product of two groups.

(1) (At most so many) Let $G$ be a group with identity $e$ and let $x, y \in G$ satisfy $G = \langle \{x, y\} \rangle$, $yxy^{-1} = x^{-1}$ and $y^2 \in \langle x \rangle$. Then every element of $G$ is $x^k$ or $x^k y$ for some integer $k$. If moreover $n$ is a natural number and $x^n = e$, then every element of $G$ is $x^k$ or $x^k y$ for an integer $k$ with $0 \le k \le n - 1$; hence $G$ is finite and $|G| \le 2n$.

In (2)–(5), for an integer $n \ge 0$ let $P_n = \langle a, b \mid a^n = 1,\ b^2 = 1,\ bab^{-1} = a^{-1} \rangle$. If $n = 0$, then $a^0 = \varepsilon$, so the first relation may be left out.

(2) (Dihedral groups) If $n \ge 3$, then $D_n$ has the presentation $P_n$ via the function with value $r$ at $a$ and $s$ at $b$.

(3) (Relations giving the same group) For every integer $n \ge 0$, replacing the relation "$bab^{-1} = a^{-1}$" of $P_n$ by "$(ab)^2 = 1$" or by "$(ba)^2 = 1$" gives the same group.

(4) (The cases $n = 1, 2$) (i) $\mathbb{Z}_2$ has the presentation $P_1$ via the function with value $[0]$ at $a$ and $[1]$ at $b$. (ii) $\mathbb{Z}_2 \times \mathbb{Z}_2$ has the presentation $P_2$ via the function with value $([1], [0])$ at $a$ and $([0], [1])$ at $b$. (iii) Hence for every natural number $n$ the group $P_n$ has exactly $2n$ elements, namely $\overline{a}^{\,k}$ and $\overline{a}^{\,k}\,\overline{b}$ for integers $k$ with $0 \le k \le n - 1$. This site does not call $P_1$ and $P_2$ dihedral groups.

(5) (Two generators with square $1$) Let $n \ge 0$ be an integer. There is exactly one isomorphism $\langle c, d \mid c^2 = 1,\ d^2 = 1,\ (cd)^n = 1 \rangle \to P_n$ sending $\overline{c}$ to $\overline{ab}$ and $\overline{d}$ to $\overline{b}$; its inverse sends $\overline{a}$ to $\overline{cd}$ and $\overline{b}$ to $\overline{d}$. Hence, if $n \ge 3$, then $D_n$ has the presentation on the left via the function with value $rs$ at $c$ and $s$ at $d$. Also, the symmetric group $S_3$ has the presentation on the left with $n = 3$ via the function with value $(1\ 3)$ at $c$ and $(1\ 2)$ at $d$.

(6) (The quaternion group) The two groups $\langle x, y \mid x^4 = 1,\ y^2 = x^2,\ yxy^{-1} = x^{-1} \rangle$ and $\langle x, y \mid y^2 = x^2,\ yxy^{-1} = x^{-1} \rangle$ are the same group. $Q_8$ has this presentation via the function whose values at the generators $x$, $y$ are the permutations $a$, $b$, respectively, of the entry on the quaternion group.
:::

## 직관

관계 $bab^{-1} = a^{-1}$은 "$b$가 $a$를 지나가면 $a$가 뒤집힌다"는 규칙입니다. $\overline{b}\,\overline{a} = \overline{a}^{\,-1}\,\overline{b}$이므로 어떤 곱에서든 $\overline{b}$를 모두 오른쪽으로 옮길 수 있습니다. 오른쪽에 모인 $\overline{b}$는 $b^2 = 1$로 둘씩 지워 많아야 하나만 남깁니다. 남는 것은 $\overline{a}^{\,k}$이나 $\overline{a}^{\,k}\,\overline{b}$이고, $a^n = 1$이 있으면 $k$를 $n$가지로 줄입니다. 그래서 많아야 $2n$개입니다. 사원수군에서는 $\overline{y}^{\,2}$이 없어지지 않고 $\overline{x}^{\,2}$으로 바뀌지만 셈은 똑같습니다.

여기까지는 "많아야"일 뿐입니다. 정말 $2n$개라는 것은 관계를 지키는 군이 이미 하나 있어서 압니다. $D_n$에서 $r$와 $s$가 세 관계를 지키고 $r^k$, $r^k s$가 서로 다르므로, 그리로 가는 준동형의 값이 다른 $2n$개의 원소도 서로 다릅니다. 이 부분을 빠뜨리면 틀린 결론에 이를 수 있습니다. 아래의 반례에서 확인합시다.

(5)의 표시는 반사 둘로 이면체군을 만드는 방법입니다. 두 반사를 이어서 하면 회전이 되고, $n$은 그 회전의 위수입니다. 회전 하나와 반사 하나로 적은 (2)와 생김새는 다르지만 $c = ab$, $d = b$로 서로 옮겨집니다.

## 증명

:::idea
(1)은 $x^k$ 꼴과 $x^k y$ 꼴의 원소를 모은 집합이 부분군임을 보이면 됩니다. (2), (4), (6)은 모두 같은 두 걸음입니다. (1)로 원소를 목록 하나로 줄이고, 아는 군으로 가는 준동형이 목록의 원소들을 서로 다른 원소로 보내는지 봅니다. (3)은 두 관계가 나머지 관계를 쓰면 서로를 따라 나오게 함을, (5)는 두 방향의 준동형이 서로 역임을 확인합니다.
:::

:::hint
(1)에서 $H = \{x^k\} \cup \{x^k y\}$의 두 원소를 곱해 보세요. $(x^k y)(x^l y)$를 $yx^l = x^{-l}y$로 고치면 무엇이 남나요?
:::

:::hint
(6)에서 $x^4 = 1$이 따라 나온다는 것을 보려면, $\overline{y}$가 $\overline{y}^{\,2}$과 교환된다는 것과 $\overline{y}$로 켤레를 취하면 $\overline{x}^{\,2}$이 $\overline{x}^{\,-2}$이 된다는 것을 견주어 보세요.
:::

:::proof
"표시의 ($n$)"은 [[group-presentation|생성원과 관계로 정한 군]]의 번호, "바꾸기의 ($n$)"은 [[changing-a-presentation|표시를 바꾸는 방법]]의 번호이다.

**(1)** $H = \{x^k : k \in \mathbb{Z}\} \cup \{x^k y : k \in \mathbb{Z}\}$라 하고 $y^2 = x^c$인 정수 $c$를 잡자. $yxy^{-1} = x^{-1}$이므로 [[recognizing-dihedral-group|이면체군의 판정]]의 (1)과 [[laws-of-exponents|지수법칙]]의 (1)에 의해 모든 정수 $k$, $l$에서
$$
\begin{aligned}
x^k x^l &= x^{k+l}, \\
x^k(x^l y) &= x^{k+l}y, \\
(x^k y)x^l &= x^{k-l}y, \\
(x^k y)(x^l y) &= x^{k-l+c}
\end{aligned}
$$
이다. 따라서 $H$는 곱에 대해 닫혀 있다. $e = x^0 \in H$이고, $x^k$의 역원은 $x^{-k}$이다. 넷째 식에서 $l = k + c$로 두면 $(x^k y)(x^{k+c}y) = e$이므로 $x^k y$의 역원은 $x^{k+c}y \in H$이다. [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $H$는 부분군이고 $x = x^1$, $y = x^0 y$를 포함하므로 $H = \langle \{x, y\} \rangle = G$이다.

$x^n = e$이고 $n \ge 1$이라 하자. 정수 $k$를 $k = nq + t$, $0 \le t \le n - 1$로 쓰면([[division-theorem|나눗셈 정리]]) $x^k = x^t$이다. 따라서 $G$의 원소는 $0 \le t \le n - 1$인 $x^t$과 $x^t y$뿐이고 많아야 $2n$개이다.

**(2)** $P_n$은 $\overline{a}$와 $\overline{b}$로 생성되고(표시의 (2)) $\overline{b}\,\overline{a}\,\overline{b}^{\,-1} = \overline{a}^{\,-1}$, $\overline{b}^{\,2} = \overline{\varepsilon} \in \langle \overline{a} \rangle$, $\overline{a}^{\,n} = \overline{\varepsilon}$이다. (1)에 의해 $P_n$의 원소는 $0 \le k \le n - 1$인 $\overline{a}^{\,k}$과 $\overline{a}^{\,k}\,\overline{b}$뿐이다. 이것은 모든 자연수 $n$에서 성립한다.

$n \ge 3$이라 하자. 이면체군의 (5)에 의해 $D_n$에서 $r^n = e$, $s^2 = e$, $srs^{-1} = r^{-1}$이므로 표시의 (3)에 의해 $f(\overline{a}) = r$, $f(\overline{b}) = s$인 준동형 $f : P_n \to D_n$이 있다. $f$는 위의 원소들을 $r^k$과 $r^k s$($0 \le k \le n - 1$)로 보내고, 이면체군의 (4)에 의해 이 $2n$개는 서로 다르며 $D_n$의 모든 원소이다. 따라서 $f$는 전단사이고 동형사상이다.

**(3)** $R_0 = \{a^n, b^2\}$이라 하고, $R_0$에 $bab^{-1}a$, $abab$, $baba$ 가운데 하나를 더한 집합을 차례로 $R_1$, $R_2$, $R_3$이라 하자. 관계 "$bab^{-1} = a^{-1}$"은 $bab^{-1}a$이다. $b^{-1} = b^{-2}b$이므로 자유군에서
$$
bab^{-1}a = (ba)\,b^{-2}\,(ba)^{-1}\,(baba)
$$
이다. $(ba)b^{-2}(ba)^{-1}$은 $R_0$의 따름 관계이므로([[normal-closure|정규닫힘]]의 (2)), $R_1$의 정규닫힘은 $baba$를 포함하고 $R_3$의 정규닫힘은 $bab^{-1}a$를 포함한다. 바꾸기의 (1)에 의해 $R_1$과 $R_3$은 같은 군을 정한다. 또 $baba = b(abab)b^{-1}$이므로 바꾸기의 (1)의 (ii)에 의해 $R_2$와 $R_3$도 같은 군을 정한다.

**(4)** (i) $\mathbb{Z}_2$에서 $1 \cdot [0] = [0]$, $2 \cdot [1] = [0]$, $[1] + [0] - [1] = -[0]$이므로 $f(\overline{a}) = [0]$, $f(\overline{b}) = [1]$인 준동형 $f : P_1 \to \mathbb{Z}_2$가 있다. (2)의 첫 문단에 의해 $P_1$의 원소는 $\overline{\varepsilon}$과 $\overline{b}$뿐이고 그 값 $[0]$, $[1]$은 서로 다르며 $\mathbb{Z}_2$의 모든 원소이다. 따라서 $f$는 동형사상이다.

(ii) $\mathbb{Z}_2 \times \mathbb{Z}_2$는 아벨군이고 모든 원소 $z$에서 $2 \cdot z = 0$, 곧 $-z = z$이므로, 진술의 함수는 세 관계를 지키고 준동형 $f : P_2 \to \mathbb{Z}_2 \times \mathbb{Z}_2$를 정한다. $P_2$의 원소는 $\overline{\varepsilon}$, $\overline{a}$, $\overline{b}$, $\overline{a}\,\overline{b}$뿐이고 그 값은 차례로 $([0],[0])$, $([1],[0])$, $([0],[1])$, $([1],[1])$이다. 이 넷은 서로 다르고 $\mathbb{Z}_2 \times \mathbb{Z}_2$의 모든 원소이므로 $f$는 동형사상이다.

(iii) (2), (i), (ii)의 증명에서 목록에 있는 $2n$개의 원소가 서로 다른 값을 갖는 것을 보았으므로 그 원소들은 서로 다르다.

**(5)** 왼쪽의 군을 $Q$라 하자. $P_n$에서 $\overline{b}^{\,2}$은 항등원이고 (3)에 의해 $(\overline{ab})^2$도 항등원이다. 또 $\overline{ab}\,\overline{b} = \overline{a}$이므로 $(\overline{ab}\,\overline{b})^n = \overline{a}^{\,n}$도 항등원이다. 표시의 (3)에 의해 $\overline{c}$를 $\overline{ab}$로, $\overline{d}$를 $\overline{b}$로 보내는 준동형 $\alpha : Q \to P_n$이 하나뿐으로 있다.

$Q$에서 $\overline{c}^{\,-1} = \overline{c}$, $\overline{d}^{\,-1} = \overline{d}$이므로 $\overline{d}\,\overline{cd}\,\overline{d}^{\,-1} = \overline{d}\,\overline{c} = (\overline{c}\,\overline{d})^{-1}$이다. $(\overline{cd})^n$과 $\overline{d}^{\,2}$은 항등원이다. 따라서 $\overline{a}$를 $\overline{cd}$로, $\overline{b}$를 $\overline{d}$로 보내는 준동형 $\beta : P_n \to Q$가 있다. $\beta(\alpha(\overline{c})) = \overline{cd}\,\overline{d} = \overline{c}$, $\beta(\alpha(\overline{d})) = \overline{d}$이고 $\alpha(\beta(\overline{a})) = \overline{ab}\,\overline{b} = \overline{a}$, $\alpha(\beta(\overline{b})) = \overline{b}$이므로, 두 합성은 생성원의 류를 그대로 두고 항등함수이다([[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (7)). 곧 $\alpha$는 동형사상이고 $\beta$가 그 역이다.

$n \ge 3$이면 $\alpha$와 (2)의 동형사상의 합성은 $\overline{c}$를 $rs$로, $\overline{d}$를 $s$로 보내는 동형사상 $Q \to D_n$이고, 표시의 (4)와 (3)에 의해 이것은 진술의 함수가 표시에서 정하는 준동형이다. $n = 3$일 때 이면체군의 판정의 (3)–(5)에 의해 $r$를 $(1\ 2\ 3)$으로, $s$를 $(1\ 2)$로 보내는 동형사상 $D_3 \to S_3$이 있다. 오른쪽 것을 먼저 적용하면 $(1\ 2\ 3)(1\ 2)$는 $1$을 $3$으로, $2$를 $2$로, $3$을 $1$로 보내므로 $(1\ 3)$이다. 따라서 합성은 $\overline{c}$를 $(1\ 3)$으로, $\overline{d}$를 $(1\ 2)$로 보낸다.

**(6)** 둘째 군에서 $u = \overline{x}$, $v = \overline{y}$라 하자. $v^2 = u^2$이고 $vuv^{-1} = u^{-1}$이다. $v$는 $v^2$과 교환되므로 $vu^2v^{-1} = vv^2v^{-1} = v^2 = u^2$이다. 한편 $vu^2v^{-1} = (vuv^{-1})^2 = u^{-2}$이다. 따라서 $u^4$은 항등원이고, 표시의 (1)에 의해 $x^4$은 둘째 표시의 관계들의 따름 관계이다. 바꾸기의 (1)의 (i)에 의해 두 군은 같다.

이 군을 $P$라 하자. $v^2 = u^2 \in \langle u \rangle$이고 $u^4$이 항등원이므로 (1)에 의해 $P$의 원소는 $0 \le k \le 3$인 $u^k$과 $u^k v$뿐이다. 사원수군의 (1)에 의해 치환 $a$, $b$는 $a^4 = e$, $b^2 = a^2$, $bab^{-1} = a^{-1}$을 만족하므로 $f(u) = a$, $f(v) = b$인 준동형 $f : P \to Q_8$이 있다. $f$는 위의 원소들을 $a^k$과 $a^k b$로 보내고, 사원수군의 (3)에 의해 이 여덟 원소는 서로 다르며 $Q_8$의 모든 원소이다. 따라서 $f$는 동형사상이다.
:::

## 예시와 반례

:::example[곱을 정해진 꼴로 고치기]
$P_5$에서 $\overline{b}\,\overline{a}^{\,2}\,\overline{b}\,\overline{a}^{\,4}\,\overline{b}$를 정리해 봅시다. $\overline{b}\,\overline{a}^{\,2} = \overline{a}^{\,-2}\,\overline{b}$이고 $\overline{b}^{\,2}$은 항등원이므로 앞의 세 인자는 $\overline{a}^{\,-2}$입니다. 여기에 $\overline{a}^{\,4}\,\overline{b}$를 곱하면 $\overline{a}^{\,2}\,\overline{b}$입니다. (2)의 동형으로 $D_5$에서는 반사 $r^2s$입니다.
:::

:::example[원소가 여덟 개인 두 표시]
$P_4$와 (6)의 군은 관계 하나만 다릅니다. $P_4$에서는 $\overline{b}^{\,2}$이 항등원이고, (6)에서는 $\overline{y}^{\,2} = \overline{x}^{\,2}$입니다. 둘 다 원소가 $8$개이고 (1)이 주는 목록의 모양도 같지만, 두 군은 $D_4$와 $Q_8$이고 사원수군의 (7)에 의해 동형이 아닙니다. (1)은 원소의 목록만 알려 주고, 곱이 어떻게 되는지는 $y^2$이 무엇인지에 달려 있습니다.
:::

:::counterexample[어림보다 작은 군]
$P = \langle a, b \mid a^3 = 1,\ b^9 = 1,\ bab^{-1} = a^2 \rangle$에서 $\overline{b}$를 오른쪽으로 모으면 원소가 $\overline{a}^{\,k}\,\overline{b}^{\,l}$($0 \le k \le 2$, $0 \le l \le 8$) 꼴이므로 많아야 $27$개입니다. 그러나 실제로는 $9$개입니다. $a^3 = 1$이므로 $a^2$은 $a^{-1}$과 같고, $\overline{b}$로 켤레를 한 번 취할 때마다 $\overline{a}$가 뒤집힙니다. 홀수 번인 아홉 번을 취하면 $\overline{b}^{\,9}\,\overline{a}\,\overline{b}^{\,-9} = \overline{a}^{\,-1}$인데, $\overline{b}^{\,9}$은 항등원이므로 왼쪽은 $\overline{a}$입니다. 그래서 $\overline{a}^{\,2}$이 항등원이고 $\overline{a}^{\,3}$도 항등원이므로 $\overline{a}$가 항등원입니다. 남는 것은 $\langle b \mid b^9 = 1 \rangle$이고 $\mathbb{Z}_9$와 동형입니다. "많아야 $27$개"를 "$27$개"로 읽으면 틀립니다.
:::

:::counterexample[이면체군의 관계를 지키지만 이면체군이 아닌 상]
$a$를 $[0]$으로, $b$를 $[1]$로 보내는 함수 $\{a, b\} \to \mathbb{Z}_2$는 모든 $n \ge 3$에서 $P_n$의 관계를 지키고, 그 상은 $\mathbb{Z}_2$ 전체입니다. 두 원소가 $a^n = 1$, $b^2 = 1$, $bab^{-1} = a^{-1}$을 만족한다고 해서 그 둘이 생성하는 군이 $D_n$인 것은 아닙니다. 아는 것은 그 군이 $D_n$에서 오는 준동형의 상이라는 것뿐입니다.
:::

## 확인 질문

:::check[$P_2$에서는 왜 $\overline{a}$와 $\overline{b}$가 교환되는가?]
$\overline{b}\,\overline{a}\,\overline{b}^{\,-1} = \overline{a}^{\,-1}$인데 $\overline{a}^{\,2}$이 항등원이므로 $\overline{a}^{\,-1} = \overline{a}$입니다. 따라서 $\overline{b}\,\overline{a} = \overline{a}\,\overline{b}$입니다. $n \ge 3$이면 $D_n$에서 $r^{-1} \ne r$이므로 교환되지 않습니다.
:::

:::check[$S_3$의 원소 여섯 개를 $c$, $d$에 해당하는 $(1\ 3)$, $(1\ 2)$의 곱으로 적으면?]
$C = (1\ 3)$, $D = (1\ 2)$라 하면 $CD = (1\ 2\ 3)$이고 $DC = (1\ 3\ 2)$입니다. 여섯 원소는 $e$, $C$, $D$, $CD$, $DC$, $CDC$이고 마지막은 $(2\ 3)$입니다. $(CD)^3 = e$이므로 $CDC = DCD$입니다.
:::
