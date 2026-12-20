---
title: 유도 표현의 지표
title_en: Character of an Induced Representation
aliases: [유도 류함수, 유도 지표, 유도한 류함수, Ind f, induced character, induced class function]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "부분군 H 위의 함수 f 에서 G 위의 함수 Ind_H^G f 를 (Ind_H^G f)(g) = (1/|H|) Σ_x ḟ(x⁻¹gx)(ḟ 는 f 를 H 밖에서 0 으로 늘린 것)로 정하면, 이것은 G 의 류함수이고 f 에 대해 선형이며 항등원에서 [G : H] f(e) 이다. f 가 류함수이면 값은 g 가 고정하는 왼쪽 잉여류 C 마다 f(a⁻¹ga)(a ∈ C)를 더한 것이다. 유도 표현의 지표는 원래 표현의 지표를 이렇게 유도한 것이다."
requires: [function, subset, finite-set, group, group-basic-properties, subgroup, normal-subgroup, left-coset, lagrange-theorem, group-action, group-action-examples, sums-over-a-finite-group, sum-over-a-finite-set-in-an-abelian-group, complex-field, complex-finite-sum, function-space-on-a-finite-set, linear-maps-over-a-field, trace-of-linear-map-over-a-field, trace-of-a-block-permuting-map, representation-of-a-group, character-of-a-representation, character-of-permutation-representation, class-function, induced-representation, dimension-of-induced-representation]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "18장 Character of the Induced Representation, Theorem 18.1 과 증명 (p.83), Example 18.2, ḟ 와 Ind 의 정의 (p.84); 19장 Fröbenius Reciprocity, 첫머리와 Exercise 19.1 (p.87), Exercise 19.6 (p.89)"
    checked: original
    note: "출처 Theorem 18.1(p.83)은 잉여류의 대표 s_1 = e, s_2, …, s_r 로 Ind_H^G θ(g) = Σ_{s_i⁻¹gs_i∈H} θ(s_i⁻¹gs_i) = (1/|H|) Σ_{x∈G, xgx⁻¹∈H} θ(xgx⁻¹) 를 진술하고, 증명은 V = s_1W ⊕ ⋯ ⊕ s_rW 의 기저로 행렬을 쓴다. 이 항목의 (3)과 (5)가 첫 식이고 (1), (5)가 둘째 식이다(둘째 식의 x 를 x⁻¹ 로 바꾸면 이 항목의 x⁻¹gx 꼴이 된다). 같은 장 p.84 는 f ∈ ℂ[H] 를 H 밖에서 0 으로 늘린 ḟ 로 Ind_H^G f 를 아무 f 에 정의한다. 이 항목의 정의가 이것이다. 19장 첫머리(p.87)는 같은 함수를 Ind_H^G f(g) = Σ_{i=1}^{r} ḟ(s_igs_i⁻¹) = (1/|H|) Σ_{x∈G} ḟ(xgx⁻¹) 로 적는다. 첫 합의 켤레는 Theorem 18.1 의 s_i⁻¹gs_i 와 방향이 다르게 적혀 있다. Exercise 19.1 의 (1)은 f 가 H 의 류함수이면 Ind_H^G f 가 G 의 류함수라는 것을 보이게 하고 '둘째 식을 보면 분명하다' 고 적는다. 이 항목의 (2)는 같은 것을 f 에 류함수 가정 없이 진술한다. 확인 질문 '$H = \\{e\\}$이면 $\\operatorname{Ind}_{\\{e\\}}^G f$는 무엇인가?' 는 Example 18.2(p.84)가 자명한 부분군의 자명한 지표를 유도해 정칙 표현의 지표를 얻는 계산과 같다. 예시 'S₃ 의 원소 두 개인 부분군에서 자명한 지표를 유도하기' 와 'S₃ 의 A₃ 에서 자명한 지표를 유도하기' 는 Exercise 19.6(p.89)이 S₃ 의 아벨 부분군에서 유도한 표현을 구하게 하는 것과 같은 대상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.9절 The Mackey formula, Theorem 4.32, Remark, 증명 (p.55–56); 4.11절 Examples (p.57)"
    checked: original
    note: "출처 Theorem 4.32(p.55)는 오른쪽 잉여류 σ 마다 대표 x_σ 를 골라 χ(g) = Σ_{σ∈H\\G: x_σgx_σ⁻¹∈H} χ_V(x_σgx_σ⁻¹) 를 진술하고, 출처는 이 식을 'The Mackey formula' 라 부른다. 바로 뒤의 Remark 는 체의 표수가 |H| 와 서로소이면 이 식이 χ(g) = (1/|H|) Σ_{x∈G: xgx⁻¹∈H} χ_V(xgx⁻¹) 가 된다고 적는다. 증명(p.55–56)은 V_σ 로 나눈 대각 블록의 대각합을 더하고, σg = σ 일 때 α(f) = f(x_σ) 로 V_σ 위의 작용을 V 위의 h = x_σgx_σ⁻¹ 의 작용으로 옮긴다. 이 항목의 (5)의 증명이 왼쪽 잉여류 꼴로 같은 길을 가고, 잉여류마다 그 원소 하나를 쓸 뿐 대표의 족을 고르지 않는다. 예시 'S₃ 의 원소 두 개인 부분군에서 자명한 지표를 유도하기' 의 값 3, 1, 0 과 'S₃ 의 A₃ 에서 자명한 지표를 유도하기' 의 값 2, 0, 2 는 출처 4.11절(p.57)의 (1)의 Ind C₊ = C² ⊕ C₊ 와 (2)의 Ind C₊ = C₊ ⊕ C₋ 의 지표와 같다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며 $H$는 $G$의 [[subgroup|부분군]]이다. $\mathbb{C}^G$, $\mathbb{C}^H$와 그 연산은 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]에서 $F = \mathbb{C}$로 둔 것이고, 류함수는 [[class-function|류함수와 그 내적]]의 것이다(군 $H$ 위의 류함수도 그 항목을 $H$에 쓴 것이다). 왼쪽 잉여류와 $G/H$는 [[left-coset|잉여류]], $[G : H]$는 [[lagrange-theorem|라그랑주 정리]], 작용 $g \cdot C$는 [[group-action-examples|군의 작용의 예]]의 (5)의 것이다. 유도 표현 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$는 [[induced-representation|유도 표현]]의 것이고, 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]]의 것이다. 합 $\sum_{x \in G}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따르며, 특히 아래의 $\frac{1}{|H|}$은 복소수 $\iota(|H|)^{-1}$이다.

**유도 류함수.** $f \in \mathbb{C}^H$이면, $H$ 위에서 $f$와 같고 $G - H$에서 값이 $0$인 함수를 $\dot{f} \in \mathbb{C}^G$로 쓴다. $g \in G$에서의 값이
$$
(\operatorname{Ind}_H^G f)(g) = \frac{1}{|H|} \sum_{x \in G} \dot{f}(x^{-1}gx)
$$
인 함수 $\operatorname{Ind}_H^G f \in \mathbb{C}^G$를 $f$를 **유도한 함수**라 한다. 공간 $\operatorname{Ind}_H^G W$와 함수 $\operatorname{Ind}_H^G f$는 괄호 안의 것이 $H$의 표현의 공간인지 $\mathbb{C}^H$의 원소인지로 구별한다.

다음이 성립한다. $f$는 $\mathbb{C}^H$의 원소이고 $g \in G$이다.

1. (켤레가 $H$에 드는 원소 위의 합) $E_g = \{x \in G : x^{-1}gx \in H\}$로 두면
   $$
   \begin{aligned}
   &(\operatorname{Ind}_H^G f)(g) \\
   &\quad = \frac{1}{|H|} \sum_{x \in E_g} f(x^{-1}gx)
   \end{aligned}
   $$
   이다.
2. (류함수와 선형성) $\operatorname{Ind}_H^G f$는 $G$ 위의 류함수이다. $f$에 류함수라는 가정은 필요 없다. 또 $f$를 $\operatorname{Ind}_H^G f$로 보내는 함수 $\mathbb{C}^H \to \mathbb{C}^G$는 선형이다.
3. (잉여류 꼴) $f$가 $H$ 위의 류함수라 하자. $C \in G/H$이고 $a, a' \in C$이면, $g \cdot C = C$인 것은 정확히 $a^{-1}ga \in H$일 때이고, 그때 $f(a^{-1}ga) = f(a'^{-1}ga')$이다. 따라서 $g \cdot C = C$인 $C$에서 $f(a^{-1}ga)$ ($a \in C$)의 값이 정해지고, $(G/H)^g = \{C \in G/H : g \cdot C = C\}$로 두면
   $$
   \begin{aligned}
   &(\operatorname{Ind}_H^G f)(g) \\
   &\quad = \sum_{C \in (G/H)^g} f(a_C^{-1}ga_C)
   \end{aligned}
   $$
   이다. 오른쪽은 $C$에서의 값이 그 값인 함수 $(G/H)^g \to \mathbb{C}$의 합이고, $a_C$는 $C$의 원소이면 무엇이어도 된다는 표시이다.
4. (몇 가지 값)
   - (i) $(\operatorname{Ind}_H^G f)(e) = [G : H] \cdot f(e)$이다.
   - (ii) 모든 $x \in G$에서 $x^{-1}gx \notin H$이면 $(\operatorname{Ind}_H^G f)(g) = 0$이다.
   - (iii) $H$가 $G$의 [[normal-subgroup|정규부분군]]이고 $g \notin H$이면 $(\operatorname{Ind}_H^G f)(g) = 0$이다. $H$가 정규부분군이고 $g \in H$이면 $(\operatorname{Ind}_H^G f)(g) = \frac{1}{|H|} \sum_{x \in G} f(x^{-1}gx)$이다.
   - (iv) $H = G$이고 $f$가 $G$ 위의 류함수이면 $\operatorname{Ind}_G^G f = f$이다.
5. (유도 표현의 지표) $(W, \sigma)$가 $H$의 표현이면
   $$
   \chi_{\operatorname{Ind}_H^G W} = \operatorname{Ind}_H^G \chi_W
   $$
   이다. 곧 모든 $g \in G$에서 $\chi_{\operatorname{Ind}_H^G W}(g) = \frac{1}{|H|} \sum_{x \in E_g} \chi_W(x^{-1}gx) = \sum_{C \in (G/H)^g} \chi_W(a_C^{-1}ga_C)$이다.
:::

:::english
Let $G$ be a finite group with identity $e$ and $H$ a subgroup. $\mathbb{C}^G$, $\mathbb{C}^H$ with their operations, class functions (on $G$ and on $H$), left cosets and $G/H$, $[G : H]$, the action $g \cdot C$, the induced representation $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$, characters $\chi_V$ and sums $\sum_{x \in G}$ are those of the corresponding entries. Real numbers in complex positions follow convention (3) of the entry on the complex field; in particular $\frac{1}{|H|}$ is $\iota(|H|)^{-1}$.

**Induced function.** For $f \in \mathbb{C}^H$, let $\dot{f} \in \mathbb{C}^G$ be the function equal to $f$ on $H$ and to $0$ on $G - H$. The function $\operatorname{Ind}_H^G f \in \mathbb{C}^G$ with
$$
(\operatorname{Ind}_H^G f)(g) = \frac{1}{|H|} \sum_{x \in G} \dot{f}(x^{-1}gx)
$$
is called the function **induced** from $f$. The space $\operatorname{Ind}_H^G W$ and the function $\operatorname{Ind}_H^G f$ are distinguished by whether the argument is the space of a representation of $H$ or an element of $\mathbb{C}^H$.

The following hold, for $f \in \mathbb{C}^H$ and $g \in G$.

1. (Sum over elements whose conjugate lies in $H$) With $E_g = \{x \in G : x^{-1}gx \in H\}$,
   $$
   \begin{aligned}
   &(\operatorname{Ind}_H^G f)(g) \\
   &\quad = \frac{1}{|H|} \sum_{x \in E_g} f(x^{-1}gx).
   \end{aligned}
   $$
2. (Class function and linearity) $\operatorname{Ind}_H^G f$ is a class function on $G$; no class-function hypothesis on $f$ is needed. The map $\mathbb{C}^H \to \mathbb{C}^G$ sending $f$ to $\operatorname{Ind}_H^G f$ is linear.
3. (Coset form) Let $f$ be a class function on $H$. If $C \in G/H$ and $a, a' \in C$, then $g \cdot C = C$ exactly when $a^{-1}ga \in H$, and then $f(a^{-1}ga) = f(a'^{-1}ga')$. So for $C$ with $g \cdot C = C$ the value $f(a^{-1}ga)$ ($a \in C$) is well defined, and with $(G/H)^g = \{C \in G/H : g \cdot C = C\}$,
   $$
   \begin{aligned}
   &(\operatorname{Ind}_H^G f)(g) \\
   &\quad = \sum_{C \in (G/H)^g} f(a_C^{-1}ga_C),
   \end{aligned}
   $$
   where $a_C$ indicates that any element of $C$ may be used.
4. (Some values)
   - (i) $(\operatorname{Ind}_H^G f)(e) = [G : H] \cdot f(e)$.
   - (ii) If $x^{-1}gx \notin H$ for all $x \in G$, then $(\operatorname{Ind}_H^G f)(g) = 0$.
   - (iii) If $H$ is a normal subgroup of $G$ and $g \notin H$, then $(\operatorname{Ind}_H^G f)(g) = 0$; if $H$ is normal and $g \in H$, then $(\operatorname{Ind}_H^G f)(g) = \frac{1}{|H|} \sum_{x \in G} f(x^{-1}gx)$.
   - (iv) If $H = G$ and $f$ is a class function on $G$, then $\operatorname{Ind}_G^G f = f$.
5. (Character of the induced representation) If $(W, \sigma)$ is a representation of $H$, then
   $$
   \chi_{\operatorname{Ind}_H^G W} = \operatorname{Ind}_H^G \chi_W,
   $$
   that is, $\chi_{\operatorname{Ind}_H^G W}(g) = \frac{1}{|H|} \sum_{x \in E_g} \chi_W(x^{-1}gx) = \sum_{C \in (G/H)^g} \chi_W(a_C^{-1}ga_C)$ for all $g \in G$.
:::

## 직관

[[dimension-of-induced-representation|유도 표현의 차원]]에서 유도 표현은 잉여류마다 $W$와 같은 조각 $V_C$로 나뉘고, $g$는 조각 $V_C$를 $V_{g \cdot C}$로 옮깁니다. 대각합은 제자리에 남는 조각에서만 생기므로([[trace-of-a-block-permuting-map|조각을 옮기는 사상의 대각합]]), $\chi_{\operatorname{Ind}_H^G W}(g)$는 $g$가 고정하는 잉여류 $C$마다 그 조각 위의 대각합을 더한 것입니다. 조각 $V_C$를 그 한 점 $a$에서의 값으로 $W$와 같게 보면, $g$는 그 조각 위에서 $H$의 원소 $a^{-1}ga$처럼 작용합니다. 그래서 조각 하나가 $\chi_W(a^{-1}ga)$를 내놓습니다((5)의 둘째 식).

$a$를 고르는 일을 없애려면 잉여류의 모든 원소에 대해 평균을 냅니다. 잉여류 하나에 원소가 $|H|$개이고 그 모두가 같은 값을 주므로, $G$ 전체에 걸쳐 더하고 $|H|$로 나누면 됩니다((1)). 이 식은 $f$가 류함수가 아니어도 뜻이 있고, 변수를 켤레로 바꾸어도 합이 그대로라서 늘 류함수가 나옵니다((2)).

항등원에서는 모든 잉여류가 고정되므로 값이 $[G : H] \cdot f(e)$이고, 정규부분군에서 유도하면 $H$ 밖의 원소는 어떤 잉여류도 고정하지 못해 값이 $0$입니다((4)).

## 증명

:::idea
(1)–(4)는 합을 바꿔 쓰는 계산입니다. (3)은 $G$를 왼쪽 잉여류로 나누어 더하면 잉여류마다 같은 값이 $|H|$번 나온다는 것입니다. (5)는 조각을 옮기는 사상의 대각합으로 $\chi_{\operatorname{Ind}_H^G W}(g)$를 고정된 잉여류 위의 대각합의 합으로 바꾸고, 각 조각 위의 작용을 동형사상 $\operatorname{ev}_a$로 $W$ 위의 $\sigma(a^{-1}ga)$로 옮긴 뒤 (3)과 비교합니다.
:::

:::proof
아래에서 그냥 "합의 ($m$)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($m$)을, "잉여류의 ($m$)"은 [[left-coset|잉여류]]의 ($m$)을 가리킨다.

**1의 증명.** $x \in G - E_g$이면 $x^{-1}gx \notin H$이므로 $\dot{f}(x^{-1}gx) = 0$이고, $x \in E_g$이면 $\dot{f}(x^{-1}gx) = f(x^{-1}gx)$이다. 합의 (7)의 (iii)에 의해 $\sum_{x \in G} \dot{f}(x^{-1}gx) = \sum_{x \in E_g} f(x^{-1}gx)$이다.

**2의 증명.** $y \in G$라 하고, $z \in G$에서의 값이 $\dot{f}(z^{-1}gz)$인 함수를 $\Phi : G \to \mathbb{C}$로 쓴다. 모든 $x \in G$에서 $(y^{-1}x)^{-1}g(y^{-1}x) = x^{-1}ygy^{-1}x$이므로 $\dot{f}(x^{-1}(ygy^{-1})x) = \Phi(y^{-1}x)$이다. [[sums-over-a-finite-group|유한군 위의 합의 바꿔 쓰기]]의 (1)을 $h = y^{-1}$, $k = e$에 쓰면
$$
\begin{aligned}
\sum_{x \in G} \dot{f}(x^{-1}(ygy^{-1})x) &= \sum_{x \in G} \Phi(y^{-1}x) \\
&= \sum_{x \in G} \Phi(x)
\end{aligned}
$$
이므로 $(\operatorname{Ind}_H^G f)(ygy^{-1}) = (\operatorname{Ind}_H^G f)(g)$이다. 곧 $\operatorname{Ind}_H^G f$는 $G$ 위의 류함수이다.

$f, f' \in \mathbb{C}^H$이고 $\alpha \in \mathbb{C}$이면 $H$ 위에서도 $G - H$에서도 $(f + \alpha f')^{\cdot} = \dot{f} + \alpha \dot{f'}$의 두 쪽 값이 같으므로 두 함수는 같다. 합의 (4)의 (i)과 (6)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{Ind}_H^G (f + \alpha f')(g) \\
&\quad = (\operatorname{Ind}_H^G f)(g) + \alpha (\operatorname{Ind}_H^G f')(g)
\end{aligned}
$$
이므로 $f$를 $\operatorname{Ind}_H^G f$로 보내는 함수는 선형이다.

**3의 증명.** $C \in G/H$이고 $a, a' \in C$라 하자. 잉여류의 (3)에 의해 $C = aH$이고 $h = a^{-1}a' \in H$이며 $a' = ah$이다. [[group-action-examples|군의 작용의 예]]의 (5)에 의해 $g \cdot C = (ga)H$이고, 잉여류의 (3)에 의해 $(ga)H = aH$인 것은 정확히 $a^{-1}(ga) \in H$일 때이다. 따라서 $g \cdot C = C$인 것은 정확히 $a^{-1}ga \in H$일 때이고, 같은 것이 $a'$에 대해서도 성립한다. 이때 $k = a^{-1}ga \in H$로 두면 $a'^{-1}ga' = h^{-1}a^{-1}gah = h^{-1}kh$이고, $f$는 $H$ 위의 류함수이므로 $f(a'^{-1}ga') = f(h^{-1}k(h^{-1})^{-1}) = f(k)$이다.

$C \in G/H$에서의 값 $\varphi(C)$를, $g \cdot C = C$이면 $f(a^{-1}ga)$($a \in C$), 아니면 $0$으로 정한다(위에서 $a$에 무관하다). $x \in C$이면 위의 것에 의해 $x^{-1}gx \in H$인 것은 정확히 $g \cdot C = C$일 때이므로 $\dot{f}(x^{-1}gx) = \varphi(C)$이다. 유한군 위의 합의 바꿔 쓰기의 (4)와 합의 (4)의 (iii), 잉여류의 (6)에 의해
$$
\begin{aligned}
\sum_{x \in G} \dot{f}(x^{-1}gx) &= \sum_{C \in G/H} \sum_{x \in C} \dot{f}(x^{-1}gx) \\
&= \sum_{C \in G/H} |H| \cdot \varphi(C)
\end{aligned}
$$
이고, 합의 (4)의 (ii)와 [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 이것은 $\iota(|H|) \sum_{C \in G/H} \varphi(C)$이다. $\varphi$는 $G/H - (G/H)^g$에서 $0$이므로 합의 (7)의 (iii)에 의해
$$
\begin{aligned}
(\operatorname{Ind}_H^G f)(g) &= \sum_{C \in G/H} \varphi(C) \\
&= \sum_{C \in (G/H)^g} f(a_C^{-1}ga_C)
\end{aligned}
$$
이다.

**4의 증명.** (i) 모든 $x$에서 $x^{-1}ex = e \in H$이므로 합의 (4)의 (iii)과 복소수의 유한 합의 (10)에 의해 $\sum_{x \in G} \dot{f}(x^{-1}ex) = |G| \cdot f(e) = \iota(|G|) f(e)$이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|G| = [G : H] \cdot |H|$이고, [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 환 준동형이므로 $\iota(|G|) = \iota([G : H])\iota(|H|)$이다. 따라서 $(\operatorname{Ind}_H^G f)(e) = \iota(|H|)^{-1}\iota([G : H])\iota(|H|) f(e) = \iota([G : H]) f(e)$이다.

(ii) 이때 $E_g = \emptyset$이므로 (1)과 합의 (1)의 (ii)에 의해 값은 $0$이다.

(iii) $H$가 정규부분군이라 하자. $g \notin H$이고 어떤 $x$에서 $x^{-1}gx \in H$이면 정규부분군의 정의에 의해 $g = x(x^{-1}gx)x^{-1} \in H$이어서 모순이므로, (ii)에 의해 값은 $0$이다. $g \in H$이면 모든 $x$에서 $x^{-1}gx = x^{-1}g(x^{-1})^{-1} \in H$이므로 $E_g = G$이고 (1)이 둘째 식이다.

(iv) $H = G$이면 모든 $x$에서 $x^{-1}gx \in G$이고 $f$가 류함수이므로 $f(x^{-1}gx) = f(g)$이다. (1)과 합의 (4)의 (iii)에 의해 $(\operatorname{Ind}_G^G f)(g) = \iota(|G|)^{-1}\iota(|G|) f(g) = f(g)$이다.

**5의 증명.** $g \in G$를 고정한다. [[dimension-of-induced-representation|유도 표현의 차원]]의 (1), (2)에 의해 $\operatorname{Ind}_H^G W$는 부분공간의 족 $V_C$ ($C \in G/H$)의 내부 직합이고, $T = \widetilde{\sigma}(g)$와 $C$에서의 값이 $g \cdot C$인 함수 $\pi : G/H \to G/H$는 모든 $C$와 $f \in V_C$에서 $Tf \in V_{\pi(C)}$를 만족한다. $\pi(C) = C$인 $C$ 전체는 $(G/H)^g$이다. [[trace-of-a-block-permuting-map|조각을 옮기는 사상의 대각합]]의 (3)에 의해
$$
\chi_{\operatorname{Ind}_H^G W}(g) = \sum_{C \in (G/H)^g} \operatorname{tr}\bigl(\widetilde{\sigma}(g)|_{V_C}\bigr)
$$
이다.

$C \in (G/H)^g$이고 $a \in C$라 하자. (3)에 의해 $k = a^{-1}ga \in H$이고, $g^{-1}a = a(a^{-1}g^{-1}a) = ak^{-1}$이다. $f \in V_C$이면 유도 표현의 정의에 의해
$$
\begin{aligned}
(\widetilde{\sigma}(g)f)(a) &= f(g^{-1}a) = f(ak^{-1}) \\
&= \sigma(k^{-1})^{-1}f(a) \\
&= \sigma(k)f(a)
\end{aligned}
$$
이다. 유도 표현의 차원의 (3)의 (ii)의 동형사상 $\operatorname{ev}_a : V_C \to W$로 쓰면 $\operatorname{ev}_a \circ \widetilde{\sigma}(g)|_{V_C} = \sigma(k) \circ \operatorname{ev}_a$이고, 따라서 $\widetilde{\sigma}(g)|_{V_C} = \operatorname{ev}_a^{-1} \circ \sigma(k) \circ \operatorname{ev}_a$이다. [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (4)를 동형사상 $\operatorname{ev}_a^{-1} : W \to V_C$에 쓰면
$$
\operatorname{tr}\bigl(\widetilde{\sigma}(g)|_{V_C}\bigr) = \operatorname{tr} \sigma(k) = \chi_W(a^{-1}ga)
$$
이다. [[character-of-a-representation|표현의 지표]]의 (2)를 군 $H$의 표현 $(W, \sigma)$에 쓰면 $\chi_W$는 $H$ 위의 류함수이므로, (3)을 $f = \chi_W$에 쓰면 $\chi_{\operatorname{Ind}_H^G W}(g) = \sum_{C \in (G/H)^g} \chi_W(a_C^{-1}ga_C) = (\operatorname{Ind}_H^G \chi_W)(g)$이다. 첫 식은 (1)이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃ 의 원소 두 개인 부분군에서 자명한 지표를 유도하기]
$G = S_3$, $H = \{i, (1\ 2)\}$이고 $f = u_H$(모든 값이 $1$)라 하자. (4)의 (i)에 의해 $(\operatorname{Ind}_H^G u_H)(i) = 3$입니다. $g = (1\ 2)$이면 (3)에서 $g$가 고정하는 잉여류를 셉니다. 잉여류는 $H$, $(1\ 3)H$, $(2\ 3)H$이고, $a^{-1}ga \in H$는 $a = i$일 때만 성립하므로($(1\ 3)(1\ 2)(1\ 3) = (2\ 3)$, $(2\ 3)(1\ 2)(2\ 3) = (1\ 3)$) 값은 $1$입니다. $g = (1\ 2\ 3)$은 $3$-순환치환이고 그 켤레도 $3$-순환치환이라 $H$에 들지 않으므로 (4)의 (ii)에 의해 값은 $0$입니다. 그래서 유도한 함수의 값은 세 켤레류에서 $3$, $1$, $0$입니다.
:::

:::example[S₃ 의 A₃ 에서 자명한 지표를 유도하기]
$A_3 = \{i, (1\ 2\ 3), (1\ 3\ 2)\}$는 $S_3$의 정규부분군입니다. (4)의 (iii)에 의해 호환에서 값은 $0$이고, $3$-순환치환 $g$에서는 $\frac{1}{3} \sum_{x \in S_3} u_{A_3}(x^{-1}gx) = \frac{6}{3} = 2$입니다. 항등원에서는 (4)의 (i)에 의해 $[S_3 : A_3] \cdot 1 = 2$입니다. 그래서 값은 세 켤레류(항등원, 호환, $3$-순환치환)에서 $2$, $0$, $2$입니다.
:::

:::example[류함수가 아닌 함수를 유도해도 류함수가 나온다]
$H = \{i, (1\ 2)\}$는 아벨군이라 그 위의 모든 함수가 류함수입니다. 류함수가 아닌 함수를 보려면 $H = G$로 두면 됩니다. $G = S_3$, $f = e_{(1\ 2)}$($(1\ 2)$에서만 $1$)이면 (1)에 의해 $(\operatorname{Ind}_G^G f)(g) = \frac{1}{6} |\{x : x^{-1}gx = (1\ 2)\}|$이고, 이것은 $g$가 호환이면 $\frac{2}{6} = \frac{1}{3}$, 아니면 $0$입니다. 결과는 호환 위에서 상수인 류함수이고 $f$와 다릅니다. 그래서 (4)의 (iv)에서 류함수라는 가정은 빼면 안 됩니다.
:::

## 확인 질문

:::check[$H = \{e\}$이면 $\operatorname{Ind}_{\{e\}}^G f$는 무엇인가?]
$x^{-1}gx = e$인 것은 정확히 $g = e$일 때이므로, (1)에 의해 $g \ne e$이면 값은 $0$이고 $g = e$이면 $|G| f(e)$입니다. $f(e) = 1$이면 이것은 [[character-of-permutation-representation|순열 표현의 지표]]의 (5)의 (i)의 정칙 표현의 지표입니다.
:::

:::check[(4)의 (i)과 (5)를 함께 쓰면 무엇이 나오는가?]
$\chi_{\operatorname{Ind}_H^G W}(e) = [G : H] \cdot \chi_W(e)$이고, [[character-of-a-representation|표현의 지표]]의 (1)에 의해 양쪽은 각각 $\dim_{\mathbb{C}} \operatorname{Ind}_H^G W$와 $[G : H] \cdot \dim_{\mathbb{C}} W$입니다. $\iota$가 단사이므로 [[dimension-of-induced-representation|유도 표현의 차원]]의 (4)를 다시 얻습니다.
:::
