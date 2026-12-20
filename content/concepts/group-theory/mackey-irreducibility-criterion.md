---
title: 맥키의 기약 판정
title_en: Mackey's Irreducibility Criterion
aliases: [맥키 판정, 맥키의 판정법, Mackey irreducibility criterion, Mackey's criterion]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "H 가 G 의 부분군이면 H 위의 두 함수를 유도한 함수의 내적은 x ∈ G 마다 K_x = H ∩ xHx⁻¹ 위에서 첫 함수와 둘째 함수를 x 로 켤레로 옮긴 것의 내적을 |K_x| 배 해서 더한 것을 |H|² 으로 나눈 값이다. 그래서 H 의 표현 W 를 유도한 표현이 기약인 것은 정확히 W 가 기약이고 H 밖의 모든 x 에서 W 의 지표를 K_x 로 제한한 것과 x 로 켤레로 옮긴 지표의 내적이 0 일 때이다."
requires: [function, subset, group, group-basic-properties, subgroup, left-coset, lagrange-theorem, sum-over-a-finite-set-in-an-abelian-group, complex-field, complex-conjugate, function-space-on-a-finite-set, representation-of-a-group, representation-examples, irreducible-representation, intertwining-map, complete-reducibility, character-of-a-representation, class-function, irreducible-characters, multiplicity-of-irreducible-representation, irreducibility-criterion, induced-representation, character-of-induced-representation, frobenius-reciprocity, conjugate-representation-of-a-subgroup, symmetric-group, cycle-permutation, linear-characters, induced-representation-examples]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "20장 20.2절 Mackey-Wigner Irreducibility Criteria, Definition 20.7, Proposition 20.8, Theorem 20.9 (Mackey) 와 증명 (p.93–94); 20.1절 Theorem 20.6 (p.92); 17장, Example 17.4 (p.80–81)"
    checked: original
    note: "출처 Theorem 20.9(p.93)는 (φ, W) 를 유도한 표현이 기약인 것은 정확히 W 가 기약이고, 모든 s ∈ G − H 에서 H_s = sHs⁻¹ ∩ H 의 두 표현 (φ_s, W_s) 와 Res^H_{H_s} W 가 disjoint 일 때라고 진술한다. Definition 20.7(p.93)은 두 표현을 기약 표현의 합으로 썼을 때 공통인 기약 표현이 없는 것을 disjoint 라 하고, Proposition 20.8(p.93)은 지표가 직교하면 disjoint 라고 적는다. 이 항목의 (3)의 (ii)는 disjoint 라는 낱말 대신 지표의 내적이 0 이라는 식으로 쓴다. 출처의 증명(p.93–94)은 이중 잉여류 H\\G/H 의 대표 s 를 고르고, 유도 표현을 다시 H 로 제한하는 공식(Theorem 20.6, p.92)과 상호법칙을 써서 ⟨Ind θ, Ind θ⟩ 를 대표 s 마다의 0 이상인 정수의 합으로 쓴다. 이 항목은 대표를 고르지 않고 x ∈ G 전체에 걸친 합 (1)을 상호법칙의 류함수 꼴과 유도 류함수의 식에서 직접 얻는다. 그래서 각 항에 |K_x| 가 곱해지고 전체를 |H|² 으로 나눈다. 출처가 진술에서는 s ∈ G − H 모두를 말하고 증명에서는 대표 s 만 더하는 것은, 이 항목의 (3)에서는 x ∈ G − H 모두에 대한 조건으로 하나가 된다. Theorem 20.6 의 제한 공식은 이 항목이 쓰지 않는다. 출처 Example 17.4(p.80–81)는 자명한 부분군의 1차원 표현을 유도한 표현이 정칙 표현이라고 적는다. 예시 'H 와 xHx⁻¹ 이 항등원만 공유하면'의 H = {e} 경우와 같은 대상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.9절 The Mackey formula, Theorem 4.32 (p.55); 4.10절 Frobenius reciprocity, Theorem 4.33 (p.56); 4.11절 Examples (p.57); 4.26절 Representations of semidirect products, Theorem 4.75 (p.76)"
    checked: original
    note: "출처에서 Mackey 라는 이름은 4.9절 Theorem 4.32 의 유도 표현의 지표 공식(The Mackey formula, p.55)과 4.26절 Theorem 4.75 (iv) 의 'Mackey-type formula'(p.76)에 붙어 있다. Theorem 4.75(p.76)는 A 가 아벨군인 반직곱에서 궤도와 안정자의 기약 표현으로 만든 유도 표현 V(O,U) 가 기약이라고 진술한다. 이 항목의 판정과 그 증명의 길은 Singh 의 Theorem 20.9 를 따르고, 계산에 쓰는 상호법칙은 출처 Theorem 4.33(p.56)의 것과 같은 사실이다. 출처 4.11절의 첫째 예(p.57)는 S₃ 의 ℤ₂ 에서 C₋ 를 유도한 것이 C² ⊕ C₋ 라고 적는다. 예시 'S₃ 의 원소 두 개인 부분군에서 부호를 유도하면 기약이 아니다'와 같은 대상이고, 기약이 아니라는 결론이 같다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며 $H$는 $G$의 [[subgroup|부분군]]이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_W$는 [[character-of-a-representation|표현의 지표]], 류함수와 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]](군 $H$와 그 부분군에서는 그 항목을 그 군에 쓴 것)의 것이다. 유도 표현 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$는 [[induced-representation|유도 표현]], 함수를 유도한 $\operatorname{Ind}_H^G f$는 [[character-of-induced-representation|유도 표현의 지표]], 제한한 함수 $f|_K$는 [[frobenius-reciprocity|프로베니우스 상호법칙]], $K_x$와 켤레로 옮긴 표현 $(W, {}^{x}\sigma)$, 켤레로 옮긴 함수 ${}^{x}f$는 [[conjugate-representation-of-a-subgroup|켤레로 옮긴 표현]]의 것이다. $\mathbb{C}^H$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]에서 $F = \mathbb{C}$로 둔 것이다. 합 $\sum_{x \in G}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

다음이 성립한다.

1. (유도한 두 함수의 내적) $f_1, f_2 \in \mathbb{C}^H$이면
   $$
   \begin{aligned}
   &\langle \operatorname{Ind}_H^G f_1, \operatorname{Ind}_H^G f_2 \rangle_G \\
   &\quad = \frac{1}{|H|^2} \sum_{x \in G} |K_x| \\
   &\qquad\quad \cdot \bigl\langle f_1|_{K_x}, {}^{x}f_2 \bigr\rangle_{K_x}
   \end{aligned}
   $$
   이다. 오른쪽은 $x$에서의 값이 $\iota(|K_x|)\,\langle f_1|_{K_x}, {}^{x}f_2 \rangle_{K_x}$인 함수 $G \to \mathbb{C}$의 합을 $\iota(|H|)^2$으로 나눈 것이다.
2. (지표의 경우) $(W, \sigma)$가 $H$의 표현이고 $\theta = \chi_W$라 하자. 모든 $x \in G$에서 $\langle \theta|_{K_x}, {}^{x}\theta \rangle_{K_x} = \iota(n_x)$인 $0$ 이상인 정수 $n_x$가 있다. $x \in H$이면 $\langle \theta|_{K_x}, {}^{x}\theta \rangle_{K_x} = \langle \theta, \theta \rangle_H$이고
   $$
   \begin{aligned}
   &\langle \operatorname{Ind}_H^G \theta, \operatorname{Ind}_H^G \theta \rangle_G \\
   &\quad = \langle \theta, \theta \rangle_H \\
   &\qquad + \frac{1}{|H|^2} \sum_{x \in G - H} |K_x|\, \iota(n_x)
   \end{aligned}
   $$
   이다.
3. (맥키의 기약 판정) $(W, \sigma)$가 $H$의 표현이고 $\theta = \chi_W$라 하자. 유도 표현 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$가 기약 표현인 것은 정확히 다음 둘이 함께 성립할 때이다.
   - (i) $(W, \sigma)$는 기약 표현이다.
   - (ii) 모든 $x \in G - H$에서 $\langle \theta|_{K_x}, {}^{x}\theta \rangle_{K_x} = 0$이다.
4. (잉여류마다 하나) $x \in G$이고 $h \in H$이며 $\theta$가 (2)의 것이면 $\langle \theta|_{K_{xh}}, {}^{xh}\theta \rangle_{K_{xh}} = \langle \theta|_{K_x}, {}^{x}\theta \rangle_{K_x}$이다. 따라서 (3)의 (ii)는 $G - H$에 드는 왼쪽 잉여류마다 그 원소 하나에서만 확인하면 된다.
:::

:::english
Let $G$ be a finite group with identity $e$ and $H$ a subgroup. Representations, irreducibility, characters, class functions and inner products, induced representations and induced functions, restricted functions $f|_K$, and $K_x$, ${}^{x}\sigma$, ${}^{x}f$ are those of the corresponding entries.

1. (Inner product of two induced functions) For $f_1, f_2 \in \mathbb{C}^H$,
   $$
   \begin{aligned}
   &\langle \operatorname{Ind}_H^G f_1, \operatorname{Ind}_H^G f_2 \rangle_G \\
   &\quad = \frac{1}{|H|^2} \sum_{x \in G} |K_x| \, \bigl\langle f_1|_{K_x}, {}^{x}f_2 \bigr\rangle_{K_x}.
   \end{aligned}
   $$
2. (Characters) Let $(W, \sigma)$ be a representation of $H$ and $\theta = \chi_W$. For every $x \in G$ there is an integer $n_x \ge 0$ with $\langle \theta|_{K_x}, {}^{x}\theta \rangle_{K_x} = \iota(n_x)$. For $x \in H$ this inner product equals $\langle \theta, \theta \rangle_H$, and
   $$
   \begin{aligned}
   &\langle \operatorname{Ind}_H^G \theta, \operatorname{Ind}_H^G \theta \rangle_G \\
   &\quad = \langle \theta, \theta \rangle_H \\
   &\qquad + \frac{1}{|H|^2} \sum_{x \in G - H} |K_x|\, \iota(n_x).
   \end{aligned}
   $$
3. (Mackey's irreducibility criterion) The induced representation $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$ is irreducible exactly when (i) $(W, \sigma)$ is irreducible and (ii) $\langle \theta|_{K_x}, {}^{x}\theta \rangle_{K_x} = 0$ for every $x \in G - H$.
4. (One element per coset) For $x \in G$ and $h \in H$, $\langle \theta|_{K_{xh}}, {}^{xh}\theta \rangle_{K_{xh}} = \langle \theta|_{K_x}, {}^{x}\theta \rangle_{K_x}$. Hence (ii) of (3) needs to be checked only at one element of each left coset contained in $G - H$.
:::

## 직관

유도 표현이 기약인지는 [[irreducibility-criterion|기약 판정]]에 따라 지표의 제곱 노름이 $1$인지로 정해집니다. 상호법칙으로 이 노름을 $H$ 위의 내적으로 옮기면, $H$의 원소 $k$에서 유도한 지표의 값은 "$x^{-1}kx$가 다시 $H$에 드는 $x$"에 걸친 합이므로, $x$마다 $k$가 $K_x$에 드는 부분만 남습니다. 그래서 $x$마다 $K_x$ 위에서 "원래 지표"와 "$x$로 옮긴 지표"를 비교하는 항이 하나씩 생깁니다.

$x \in H$인 항들은 모두 $\langle \theta, \theta \rangle_H$와 같고 이것들만 더해도 이미 $\langle \theta, \theta \rangle_H$입니다. 나머지 항은 모두 $0$ 이상입니다. 따라서 전체가 $1$이려면 $\langle \theta, \theta \rangle_H = 1$, 곧 $W$가 기약이어야 하고 $H$ 밖의 항이 모두 $0$이어야 합니다. 정수라는 것이 쓰이는 곳은 "$0$ 이상인 정수의 합이 $0$이면 모두 $0$"과 "$\langle \theta, \theta \rangle_H$가 $0$이거나 $1$"이라는 두 단계입니다.

## 증명

:::idea
(1)은 상호법칙의 류함수 꼴을 $\psi = \operatorname{Ind}_H^G f_2$에 쓰고 유도 류함수의 식을 펼친 뒤 합의 순서를 바꾸는 계산입니다. (2)와 (3)은 각 항이 두 표현의 지표의 내적이라 $0$ 이상인 정수라는 것과 (1)을 합친 것입니다.
:::

:::hint
(1)에서 $k \in H$이고 $x \in G$일 때 $x^{-1}kx \in H$인 것은 정확히 $k \in K_x$일 때라는 것을 먼저 확인하세요.
:::

:::proof
**1의 증명.** 이 증명에서 $\dot{f}_2$는 $H$ 위에서 $f_2$와 같고 $G - H$에서 $0$인 함수이다([[character-of-induced-representation|유도 표현의 지표]]). $\psi = \operatorname{Ind}_H^G f_2$라 하면 유도 표현의 지표의 (2)에 의해 $\psi$는 $G$ 위의 류함수이고, 상호법칙의 (2)에 의해 $\langle \operatorname{Ind}_H^G f_1, \psi \rangle_G = \langle f_1, \psi|_H \rangle_H$이다. 내적의 정의([[class-function|류함수와 그 내적]])와 유도 류함수의 정의에 의해
$$
\begin{aligned}
&\langle f_1, \psi|_H \rangle_H \\
&\quad = \frac{1}{|H|} \sum_{k \in H} f_1(k)\,\overline{\psi(k)} \\
&\quad = \frac{1}{|H|^2} \sum_{k \in H} \sum_{x \in G} f_1(k)\,\overline{\dot{f}_2(x^{-1}kx)}
\end{aligned}
$$
이다. 둘째 등호에서는 켤레가 합과 곱을 지키고 $\overline{\iota(|H|)^{-1}} = \iota(|H|)^{-1}$임([[complex-conjugate|켤레복소수]])과 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (6)의 (i)을 썼다. 같은 항목의 (9)에 의해 두 합의 순서를 바꾸어 $\sum_{x \in G} \sum_{k \in H}$로 쓸 수 있다.

$x \in G$를 고정하자. $k \in H$에 대하여 $x^{-1}kx \in H$인 것은 정확히 $k \in xHx^{-1}$일 때이므로($x^{-1}kx = h$와 $k = xhx^{-1}$은 같은 말이다), 정확히 $k \in K_x$일 때이다. $k \in H - K_x$이면 $\dot{f}_2(x^{-1}kx) = 0$이고, $k \in K_x$이면 $\dot{f}_2(x^{-1}kx) = f_2(x^{-1}kx) = {}^{x}f_2(k)$이다. 따라서 합의 항목의 (7)의 (iii)과 $K_x$ 위의 내적의 정의에 의해
$$
\begin{aligned}
&\sum_{k \in H} f_1(k)\,\overline{\dot{f}_2(x^{-1}kx)} \\
&\quad = \sum_{k \in K_x} f_1(k)\,\overline{{}^{x}f_2(k)} \\
&\quad = \iota(|K_x|)\, \bigl\langle f_1|_{K_x}, {}^{x}f_2 \bigr\rangle_{K_x}
\end{aligned}
$$
이다. 이것을 $x$에 대하여 더하면 (1)이 나온다.

**2의 증명.** $x \in G$라 하자. [[frobenius-reciprocity|프로베니우스 상호법칙]]의 (3)의 (i)을 군 $H$와 그 부분군 $K_x$에 쓰면 $\theta|_{K_x}$는 $K_x$의 표현 $(W, \sigma|_{K_x})$의 지표이고, [[conjugate-representation-of-a-subgroup|켤레로 옮긴 표현]]의 (1)에 의해 ${}^{x}\theta$는 $K_x$의 표현 $(W, {}^{x}\sigma)$의 지표이다. [[complete-reducibility|기약 표현으로의 분해]]의 (2)에 의해 두 표현의 공간은 각각 기약인 $K_x$-불변 부분공간의 내부 직합이고, [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 (4)를 군 $K_x$에 쓰면 $\langle \theta|_{K_x}, {}^{x}\theta \rangle_{K_x} = \iota(|P|)$인 유한집합 $P$가 있다. $n_x = |P|$로 두면 된다.

$x \in H$이면 켤레로 옮긴 표현의 (2)에 의해 $K_x = H$이고, $\theta$는 류함수이므로([[class-function|류함수와 그 내적]]의 (1)) ${}^{x}\theta = \theta$이다. 따라서 $\langle \theta|_{K_x}, {}^{x}\theta \rangle_{K_x} = \langle \theta, \theta \rangle_H$이고, 이 항에 곱해지는 $|K_x|$는 $|H|$이다. (1)을 $f_1 = f_2 = \theta$에 쓰고 합의 항목의 (7)의 (ii)로 $G$를 $H$와 $G - H$로 나누면, $H$ 위의 합은 같은 항목의 (4)의 (iii)에 의해 $|H| \cdot \iota(|H|)\langle \theta, \theta \rangle_H$이므로 이것을 $\iota(|H|)^2$으로 나눈 것은 $\langle \theta, \theta \rangle_H$이다. 이것이 (2)의 식이다.

**3의 증명.** [[character-of-induced-representation|유도 표현의 지표]]의 (5)에 의해 유도 표현의 지표는 $\operatorname{Ind}_H^G \theta$이다. [[irreducibility-criterion|기약 판정]]의 (1)을 $G$의 표현 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$와 $H$의 표현 $(W, \sigma)$에 쓰면 $\langle \operatorname{Ind}_H^G \theta, \operatorname{Ind}_H^G \theta \rangle_G = \iota(N)$, $\langle \theta, \theta \rangle_H = \iota(M)$인 $0$ 이상인 정수 $N$, $M$이 있다. (2)의 식의 양변에 $\iota(|H|)^2$을 곱하면 [[complex-field|복소수체]]의 (2)에 의해 $\iota$가 단사인 환 준동형이므로 정수의 등식
$$
|H|^2 N = |H|^2 M + \sum_{x \in G - H} |K_x|\, n_x
$$
을 얻는다(합의 항목의 (5)의 (i)). 오른쪽의 합의 각 항은 $0$ 이상인 정수이다.

먼저 유도 표현이 기약이라 하자. 기약 판정의 (3)에 의해 $N = 1$이다. 합이 $0$ 이상이므로 $|H|^2 \ge |H|^2 M$이고 $M \le 1$이다. $M = 0$이면 기약 판정의 (2)에 의해 $W = \{0_W\}$이고, [[induced-representation|유도 표현]]의 (4)에 의해 $\operatorname{Ind}_H^G W$는 영공간이므로 다시 기약 판정의 (2)에 의해 $N = 0$이 되어 $N = 1$과 어긋난다. 따라서 $M = 1$이고 기약 판정의 (3)에 의해 $(W, \sigma)$는 기약이다. 그러면 $\sum_{x \in G - H} |K_x|\, n_x = 0$이다. 어떤 $x \in G - H$에서 $n_x \ge 1$이면, $e \in K_x$이므로 $|K_x| \ge 1$이고 나머지 항이 $0$ 이상이므로 합이 $1$ 이상이 되어 어긋난다. 따라서 모든 $x \in G - H$에서 $n_x = 0$이고 $\langle \theta|_{K_x}, {}^{x}\theta \rangle_{K_x} = 0$이다.

거꾸로 (i)과 (ii)가 성립하면 기약 판정의 (3)에 의해 $M = 1$이고 모든 $x \in G - H$에서 $n_x = 0$이므로 $|H|^2 N = |H|^2$, 곧 $N = 1$이다. 기약 판정의 (3)에 의해 유도 표현은 기약이다.

**4의 증명.** 켤레로 옮긴 표현의 (3)에 의해 $K_{xh} = K_x$이고, $\theta$는 류함수이므로 ${}^{xh}\theta = {}^{x}\theta$이다. 따라서 두 내적은 같은 군 $K_x$ 위의 같은 두 함수의 내적이다. $y \in G - H$이고 $C = yH$이면 $C$의 모든 원소는 $yh$($h \in H$) 꼴이므로([[left-coset|잉여류]]) $C$ 위에서 (3)의 (ii)의 내적은 $y$에서의 값과 같다. 또 $y \notin H$이면 $yH \cap H = \emptyset$이므로($yh \in H$이면 $y = (yh)h^{-1} \in H$) $C \subseteq G - H$이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃ 의 원소 두 개인 부분군에서 부호를 유도하면 기약이 아니다]
$G = S_3$, $H = \{i, (1\ 2)\}$이고 $\theta$가 $\theta(i) = 1$, $\theta((1\ 2)) = -1$인 $H$의 [[linear-characters|1차원 지표]]라 합시다. 그 항목의 (2)에 의해 $\theta$는 $H$의 $1$차원 표현의 지표이므로 (2), (3)을 쓸 수 있습니다. $x = (1\ 3)$이면 $xHx^{-1} = \{i, (2\ 3)\}$이므로 $K_x = \{i\}$이고
$$
\bigl\langle \theta|_{K_x}, {}^{x}\theta \bigr\rangle_{K_x} = \theta(i)\,\overline{\theta(i)} = 1 \ne 0
$$
입니다. (3)의 (ii)가 깨지므로 유도 표현(차원 $3$)은 기약이 아닙니다. 실제로 (2)의 식으로 노름을 셉니다. $G - H$는 왼쪽 잉여류 $(1\ 3)H$와 $(2\ 3)H$로 나뉘고, $(2\ 3)H(2\ 3)^{-1} = \{i, (1\ 3)\}$이므로 $x \in G - H$인 네 원소 모두에서 $K_x = \{i\}$, $n_x = 1$입니다. 따라서 $\langle \operatorname{Ind}_H^G \theta, \operatorname{Ind}_H^G \theta \rangle_G = 1 + \frac{4}{4} = 2$입니다.
:::

:::example[H 와 xHx⁻¹ 이 항등원만 공유하면]
$(W, \sigma)$가 $H$의 표현이고 $\theta = \chi_W$, $W \ne \{0_W\}$이며 어떤 $x \in G - H$에서 $K_x = \{e\}$이면
$$
\begin{aligned}
\bigl\langle \theta|_{\{e\}}, {}^{x}\theta \bigr\rangle_{\{e\}} &= \theta(e)\,\overline{\theta(e)} \\
&= \iota(\dim_{\mathbb{C}} W)^2 \ne 0
\end{aligned}
$$
이므로 유도 표현은 기약이 아닙니다. 특히 $H = \{e\}$이고 $G \ne \{e\}$이면 모든 $x \in G - H$에서 $K_x = \{e\}$이므로, 자명군의 영공간이 아닌 표현을 유도한 표현은 기약이 아닙니다. 위의 $S_3$의 예도 $K_{(1\ 3)} = \{i\}$인 경우입니다.
:::

:::counterexample[W ≠ 0 이면 x 를 H 의 원소까지 넣은 (ii)는 늘 깨진다]
(3)의 (ii)를 $G - H$가 아니라 $G$의 모든 $x$에 대한 조건으로 바꾸면, $W \ne \{0_W\}$인 한 성립하지 않습니다. $x \in H$이면 (2)에 의해 그 내적은 $\langle \theta, \theta \rangle_H$이고, $W \ne \{0_W\}$이면 [[irreducibility-criterion|기약 판정]]의 (2)에 의해 이것은 $0$이 아니기 때문입니다. $x \in H$인 항은 (2)의 식에서 $\langle \theta, \theta \rangle_H$로 따로 셉니다.
:::

## 확인 질문

:::check[$H = G$이면 (3)은 무엇을 말하는가?]
$G - H = \emptyset$이므로 (ii)는 늘 성립하고, (3)은 "유도 표현이 기약인 것은 정확히 $W$가 기약일 때"가 됩니다. [[induced-representation-examples|유도 표현의 예]]의 (1)에서 $H = G$이면 유도 표현은 $W$와 동형이므로 이것과 맞습니다.
:::

:::check[$K_x = H$인 $x \in G - H$에서 (ii)의 조건은 무엇인가?]
$\theta|_{K_x} = \theta$이므로 조건은 $\langle \theta, {}^{x}\theta \rangle_H = 0$입니다. $\theta$와 ${}^{x}\theta$가 둘 다 $\operatorname{Irr}(H)$의 원소이면, [[irreducible-characters|기약 지표 전체]]의 (1)에 의해 이것은 ${}^{x}\theta \ne \theta$와 같은 말입니다. $H$가 정규부분군이면 [[conjugate-representation-of-a-subgroup|켤레로 옮긴 표현]]의 (4)의 (i)에 의해 모든 $x$가 이 경우입니다.
:::
