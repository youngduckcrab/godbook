---
title: 유도로 만든 기약 표현의 예
title_en: Examples of Irreducible Representations Obtained by Induction
aliases: [유도 표현의 분해의 예, 원소가 21 개인 군의 지표, A₅ 로의 유도, induction examples]
kind: proposition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "S₄ 에서 4 를 고정하는 원소 여섯 개의 부분군 H 위의 세 지표 — 자명한 지표, 부호의 제한, 2차원 기약 지표의 제한 — 를 유도하면 각각 u + χ, sgn + sgnχ, χ + sgnχ + ξ 로 분해된다. 또 ℤ₇ 위의 일차함수 x ↦ ax + b (a = 1, 2, 4) 로 원소가 21 개인 비아벨군을 만들고, 원소가 7 개인 정규부분군의 1차원 지표를 유도해 3차원 기약 지표 둘을 얻어 지표 다섯 개를 모두 적는다. 끝으로 A₅ 에서 5 를 고정하는 원소 열두 개의 부분군과 길이 5 인 순환치환이 생성하는 부분군의 1차원·3차원 지표를 유도해 A₅ 의 기약 지표로 분해한다."
requires: [function, subset, injective-surjective-bijective, group, group-basic-properties, subgroup, subgroup-criteria, power-in-a-group, order-of-an-element, cyclic-subgroup, lagrange-theorem, normal-subgroup, symmetric-group, cycle-permutation, alternating-group, integers-modulo-n, prime-number, greatest-common-divisor, coprime-divides-product, sum-over-a-finite-set-in-an-abelian-group, complex-field, complex-conjugate, roots-of-unity, representation-of-a-group, character-of-a-representation, class-function, irreducible-characters, irreducibility-criterion, regular-representation-decomposition, linear-characters, character-table-of-s4, induced-representation, character-of-induced-representation, induced-representation-examples, frobenius-reciprocity, frobenius-reciprocity-consequences, conjugate-representation-of-a-subgroup, induction-from-a-normal-subgroup, characters-of-groups-of-order-pq, order-of-an-element, square-root-exists, cosine-and-sine, definition-of-pi, unit-circle-parametrization, representation-examples, character-table-of-a4, conjugacy-classes-of-s5-and-a5, character-table-of-s5, character-table-of-a5]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.11절 Examples (p.57), Problem 4.34 (p.57–58)"
    checked: original
    note: "출처 4.11절(p.57)의 셋째 예는 S₄ 의 부분군 S₃ 에서 C₊, C₋, C² 를 유도하면 각각 C₊ ⊕ C³₋, C₋ ⊕ C³₊, C² ⊕ C³₋ ⊕ C³₊ 가 된다고 적는다. 이 항목의 (1)이 같은 세 분해를, 4 를 고정하는 원소 전체의 부분군 H 와 S₄ 의 지표의 제한으로 계산한 것이다. 출처의 S₄ 지표표(3.8절)의 C₊, C₋, C², C³₊, C³₋ 는 이 사이트의 u_{S₄}(부분군에서는 u_H), sgn, ξ, sgnχ, χ 에 대응한다(출처의 C³₊ 는 호환에서 값이 −1, C³₋ 는 1 이다). 같은 절의 Problem 4.34(p.57–58)는 A₅ 의 표현을 ℤ₂, ℤ₃, ℤ₅, A₄, ℤ₂ × ℤ₂ 의 모든 기약 표현에서 유도해 기약 표현으로 분해하라는 문제이다. 이 항목의 (3)의 (iii)은 그 (d)를 5 를 고정하는 원소의 부분군 H₄ 에서, (v)는 그 (c)를 ⟨γ⟩ 에서 계산한 것이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "19장, Exercise 19.7 (p.89–90); 18장, Exercise 18.11 (p.86); 21장 21.1.1, Example 21.8, Exercise 21.9, Theorem 21.10 (p.99)"
    checked: original
    note: "출처 Exercise 19.7(p.89–90)은 S₃ 의 지표 φ(값 2, 0, −1)를 마지막 문자 4 를 고정하는 부분군으로 본 S₃ 에서 S₄ 로 유도해 χ₃ + χ₄ + χ₅ 로 분해하라는 연습이다. 이 항목의 (1)의 (iv)가 그 분해이다(출처의 χ₃, χ₄, χ₅ 가 이 사이트의 χ, sgnχ, ξ). 출처 Exercise 18.11(p.86)은 S_n 을 마지막 문자 n + 1 을 고정하는 S_{n+1} 의 부분군으로 보고 S_n 의 순열 표현 ρ 를 유도한 표현과 지표를 구하라는 연습이다. n = 3 이면 ρ 의 지표는 u_H + ξ|_H 이므로, 그 유도는 이 항목의 (1)의 (ii)와 (iv)의 두 유도의 합과 같은 대상이다. 출처 Example 21.8(p.99)은 원소가 21 개인 군 Z/3Z ⋉ Z/7Z 를 생성원과 관계식으로 적고, 남은 기약 표현이 원소 7 개인 부분군의 1차원 표현을 유도해 얻은 차원 3 의 표현이라고 말하며, Exercise 21.9 가 그 마지막 단계를 연습으로 둔다. 이 항목의 (2)는 반직곱과 생성원·관계식 대신 ℤ₇ 위의 일차함수로 군을 만들고 그 단계를 계산한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인(A₅ 부분 포함). 독립 검토 없음"
updated: 2026-12-20
---

:::statement
지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 류함수와 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], 1차원 지표는 [[linear-characters|1차원 지표]], 함수를 유도한 $\operatorname{Ind}_H^G f$는 [[character-of-induced-representation|유도 표현의 지표]], 제한한 함수 $\psi|_H$는 [[frobenius-reciprocity|프로베니우스 상호법칙]], 켤레로 옮긴 함수 ${}^{x}f$는 [[conjugate-representation-of-a-subgroup|켤레로 옮긴 표현]]의 것이다(여러 군에서 그 항목들을 그 군에 쓴 것).

1. ($S_4$의 부분군 $H$) $S_4$, $i$, $T$, $D$, $C$, $F$, $\chi$, $\xi$는 [[character-table-of-s4|S₄ 의 지표표]]의 것이고 $H = \{\sigma \in S_4 : \sigma(4) = 4\}$로 둔다.
   - (i) $H$는 $S_4$의 부분군이고 $H = \{i, (1\ 2), (1\ 3), (2\ 3),$ $(1\ 2\ 3), (1\ 3\ 2)\}$이다. 곧 $H \cap T = \{(1\ 2), (1\ 3), (2\ 3)\}$, $H \cap C = \{(1\ 2\ 3), (1\ 3\ 2)\}$이고 $H$는 $D$, $F$와 만나지 않는다.
   - (ii) $\operatorname{Ind}_H^{S_4} u_H = u_{S_4} + \chi$이다.
   - (iii) $\operatorname{Ind}_H^{S_4} (\operatorname{sgn}|_H) = \operatorname{sgn} + \operatorname{sgn}\chi$이다.
   - (iv) $\xi|_H \in \operatorname{Irr}(H)$이고 $\operatorname{Ind}_H^{S_4} (\xi|_H) = \chi + \operatorname{sgn}\chi + \xi$이다.
2. (원소가 $21$개인 군) $\mathbb{Z}_7$과 그 덧셈·곱셈, $[c]$는 [[integers-modulo-n|법 n의 정수]]의 것이고 $S_{\mathbb{Z}_7}$은 [[symmetric-group|대칭군]]이며 그 곱은 합성이다. $\omega = \omega_7$, $\omega_3$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이다. $M = \{[1], [2], [4]\}$로 두고, $a \in M$, $b \in \mathbb{Z}_7$이면 $x \in \mathbb{Z}_7$에서의 값이 $ax + b$인 함수를 $f_{a,b} : \mathbb{Z}_7 \to \mathbb{Z}_7$로 쓰며,
   $$
   \begin{gathered}
   G_{21} = \{f_{a,b} : a \in M,\ b \in \mathbb{Z}_7\}, \\
   t = f_{[1],[1]}, \quad u = f_{[2],[0]}
   \end{gathered}
   $$
   로 둔다. $a \in M$이면 $[a'] a = [1]$인 $a' \in \{1, 2, 4\}$를 $a'$으로 쓴다. 곧 $[1]' = 1$, $[2]' = 4$, $[4]' = 2$이다. 이 이름들($M$, $f_{a,b}$, $G_{21}$, $t$, $u$, $a'$, 아래의 $\theta_c$, $\lambda_m$, $\nu$, $\nu'$)은 이 항목에서만 쓴다.
   - (i) ($G_{21}$) 모든 $f_{a,b}$는 $S_{\mathbb{Z}_7}$의 원소이고, $f_{a,b} = f_{c,d}$인 것은 정확히 $a = c$이고 $b = d$일 때이다. $f_{a,b} \circ f_{c,d} = f_{ac,\, ad + b}$이고, $G_{21}$은 $S_{\mathbb{Z}_7}$의 부분군이며 $|G_{21}| = 21$이다. $G_{21}$은 아벨군이 아니다.
   - (ii) ($Q = \langle t \rangle$) 모든 정수 $k$에서 $t^k = f_{[1],[k]}$이고 $\operatorname{ord}(t) = 7$이다. $Q = \langle t \rangle = \{f_{[1],b} : b \in \mathbb{Z}_7\}$로 두면 $[G_{21} : Q] = 3$이다. $x = f_{a,b} \in G_{21}$이고 $k$가 정수이면 $x^{-1}t^kx = t^{a'k}$이다. 따라서 $Q$는 $G_{21}$의 정규부분군이다.
   - (iii) ($Q$의 1차원 지표) 정수 $c$마다 모든 정수 $k$에서 $\theta_c(t^k) = \omega^{ck}$인 함수 $\theta_c : Q \to \mathbb{C}$가 정확히 하나 있고, $\theta_c$는 $Q$의 1차원 지표이다. $x = f_{a,b}$이면 ${}^{x}\theta_c = \theta_{a'c}$이다.
   - (iv) ($3$차원 기약 지표) $7 \nmid c$이면 $\operatorname{Ind}_Q^{G_{21}} \theta_c \in \operatorname{Irr}(G_{21})$이고 그 $d$는 $3$이다. $\operatorname{Ind}_Q^{G_{21}} \theta_c$는 $Q$ 밖에서 $0$이고, 모든 정수 $k$에서 $t^k$에서의 값이 $\omega^{ck} + \omega^{2ck} + \omega^{4ck}$이다. 또 $\operatorname{Ind}_Q^{G_{21}} \theta_c = \operatorname{Ind}_Q^{G_{21}} \theta_{2c} = \operatorname{Ind}_Q^{G_{21}} \theta_{4c}$이다.
   - (v) ($1$차원 지표) 정수 $m$마다, 모든 $b \in \mathbb{Z}_7$과 $j \in \{0, 1, 2\}$에서 $\lambda_m(f_{[2^j],b}) = \omega_3^{mj}$인 함수 $\lambda_m : G_{21} \to \mathbb{C}$가 정확히 하나 있고, $\lambda_m$은 $G_{21}$의 1차원 지표이다. $\lambda_0$, $\lambda_1$, $\lambda_2$는 서로 다르다.
   - (vi) (기약 지표 전체) $\nu = \omega + \omega^2 + \omega^4$, $\nu' = \omega^3 + \omega^5 + \omega^6$으로 두면 $\nu + \nu' = -1$, $\nu\nu' = 2$이고 $\nu \ne \nu'$이다.
     $$
     \begin{aligned}
     \operatorname{Irr}(G_{21}) = \{&\lambda_0,\ \lambda_1,\ \lambda_2, \\
     &\operatorname{Ind}_Q^{G_{21}} \theta_1, \\
     &\operatorname{Ind}_Q^{G_{21}} \theta_3\}
     \end{aligned}
     $$
     이고, 적은 다섯은 서로 다르며 $d$는 차례로 $1$, $1$, $1$, $3$, $3$이다. $\operatorname{Ind}_Q^{G_{21}} \theta_1$과 $\operatorname{Ind}_Q^{G_{21}} \theta_3$의 $t$에서의 값은 각각 $\nu$, $\nu'$이다.
3. ($A_5$의 부분군에서 유도) 이 번호의 $\chi$, $\psi$는 (1)의 $S_4$의 것이 아니라 [[character-table-of-s5|S₅ 의 지표표]]의 $S_5$의 기약 지표이다. $X = \{1, 2, 3, 4, 5\}$, $S_5$, $A_5$, $\gamma = (1\ 2\ 3\ 4\ 5)$, $A_5$의 켤레류 $\mathcal{D}_1, \dots, \mathcal{D}_5$는 [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]], $\alpha$, $\beta$, $\eta_1$, $\eta_2$는 [[character-table-of-a5|A₅ 의 지표표]], $A_4$와 그 부분집합 $C$, $D$는 [[alternating-group|교대군]]의 (5), $A_4$의 1차원 지표 $\lambda_0$, $\lambda_1$, $\lambda_2$는 [[character-table-of-a4|A₄ 의 지표표]]의 것이고, $\omega_3$, $\omega_5$는 [[roots-of-unity|1 의 거듭제곱근]]의 것이다.
   $$
   H_4 = \{\sigma \in A_5 : \sigma(5) = 5\}
   $$
   로 두고, $\sigma \in H_4$를 $\{1, 2, 3, 4\}$로 제한한 함수를 $r(\sigma)$로 쓴다. 이 번호의 이름 $H_4$, $r$, 아래의 $\kappa_k$, $\zeta_k$는 이 항목에서만 쓴다.
   - (i) ($H_4$) $H_4$는 $A_5$의 부분군이다. $H_4$의 원소는 $i$, 그리고 $D$와 $C$에 적은 열한 치환을 $5$를 고정하는 $X$의 치환으로 본 것이다. 따라서 $|H_4| = 12$이고, $H_4 \cap \mathcal{D}_2$는 $D$의 세 치환, $H_4 \cap \mathcal{D}_3$은 $C$의 여덟 치환이며, $H_4$는 $\mathcal{D}_4$, $\mathcal{D}_5$와 만나지 않는다. 모든 $\sigma \in H_4$에서 $r(\sigma) \in A_4$이고, $r : H_4 \to A_4$는 군 동형사상이다.
   - (ii) ($H_4$의 지표) $k = 0, 1, 2$이면 $\kappa_k = \lambda_k \circ r$로 두고, $\kappa_3 = \chi|_{H_4} - u_{H_4}$로 둔다. 네 함수는 모두 $H_4$의 표현의 지표이다. $\kappa_k$($k \le 2$)는 $i$와 $H_4 \cap \mathcal{D}_2$에서 $1$이고 $H_4 \cap \mathcal{D}_3$ 위의 값의 합은 $k = 0$이면 $8$, $k = 1, 2$이면 $-4$이다. $\kappa_3$은 $i$, $H_4 \cap \mathcal{D}_2$, $H_4 \cap \mathcal{D}_3$에서 차례로 $3$, $-1$, $0$이다.
   - (iii) ($H_4$에서 유도)
     $$
     \begin{aligned}
     \operatorname{Ind}_{H_4}^{A_5} \kappa_0 &= u_{A_5} + \chi|_{A_5}, \\
     \operatorname{Ind}_{H_4}^{A_5} \kappa_1 &= \operatorname{Ind}_{H_4}^{A_5} \kappa_2 = \psi|_{A_5}, \\
     \operatorname{Ind}_{H_4}^{A_5} \kappa_3 &= \chi|_{A_5} + \psi|_{A_5} \\
     &\quad + \eta_1 + \eta_2
     \end{aligned}
     $$
     이다.
   - (iv) ($\omega_5$의 두 합) $\omega_5 + \omega_5^4 = -\beta$이고 $\omega_5^2 + \omega_5^3 = -\alpha$이다.
   - (v) ($\langle \gamma \rangle$에서 유도) $\langle \gamma \rangle = \{\gamma^j : 0 \le j \le 4\}$는 원소가 $5$개인 $A_5$의 부분군이다. $k \in \{0, 1, 2, 3, 4\}$마다 모든 정수 $j$에서 $\zeta_k(\gamma^j) = \omega_5^{jk}$인 함수 $\zeta_k : \langle \gamma \rangle \to \mathbb{C}$가 정확히 하나 있고, $\zeta_k$는 $\langle \gamma \rangle$의 1차원 지표이다. 또
     $$
     \begin{aligned}
     &\operatorname{Ind}_{\langle \gamma \rangle}^{A_5} \zeta_0 \\
     &\quad = u_{A_5} + \psi|_{A_5} + \eta_1 + \eta_2, \\
     &\operatorname{Ind}_{\langle \gamma \rangle}^{A_5} \zeta_1 = \operatorname{Ind}_{\langle \gamma \rangle}^{A_5} \zeta_4 \\
     &\quad = \chi|_{A_5} + \psi|_{A_5} + \eta_1, \\
     &\operatorname{Ind}_{\langle \gamma \rangle}^{A_5} \zeta_2 = \operatorname{Ind}_{\langle \gamma \rangle}^{A_5} \zeta_3 \\
     &\quad = \chi|_{A_5} + \psi|_{A_5} + \eta_2
     \end{aligned}
     $$
     이다.
:::

:::english
Characters, class functions and inner products, $\operatorname{Irr}$, $d_\chi$, one-dimensional characters, induced functions, restrictions $\psi|_H$ and conjugates ${}^{x}f$ are those of the corresponding entries.

1. (A subgroup $H$ of $S_4$) With $S_4$, $i$, $T$, $D$, $C$, $F$, $\chi$, $\xi$ from the character table of $S_4$, let $H = \{\sigma \in S_4 : \sigma(4) = 4\}$.
   - (i) $H$ is a subgroup and $H = \{i, (1\ 2), (1\ 3), (2\ 3),$ $(1\ 2\ 3), (1\ 3\ 2)\}$; it meets $T$ in three transpositions, $C$ in two $3$-cycles, and does not meet $D$, $F$.
   - (ii) $\operatorname{Ind}_H^{S_4} u_H = u_{S_4} + \chi$.
   - (iii) $\operatorname{Ind}_H^{S_4} (\operatorname{sgn}|_H) = \operatorname{sgn} + \operatorname{sgn}\chi$.
   - (iv) $\xi|_H \in \operatorname{Irr}(H)$ and $\operatorname{Ind}_H^{S_4} (\xi|_H) = \chi + \operatorname{sgn}\chi + \xi$.
2. (A group of order $21$) Let $\omega = \omega_7$, $M = \{[1], [2], [4]\} \subseteq \mathbb{Z}_7$, $f_{a,b}(x) = ax + b$ for $a \in M$, $b \in \mathbb{Z}_7$, $G_{21} = \{f_{a,b}\}$, $t = f_{[1],[1]}$, $u = f_{[2],[0]}$, and let $a' \in \{1, 2, 4\}$ satisfy $[a']a = [1]$. These names are local to this entry.
   - (i) Each $f_{a,b}$ lies in $S_{\mathbb{Z}_7}$, $f_{a,b} = f_{c,d}$ exactly when $(a, b) = (c, d)$, $f_{a,b} \circ f_{c,d} = f_{ac,\, ad + b}$, and $G_{21}$ is a nonabelian subgroup of order $21$.
   - (ii) $t^k = f_{[1],[k]}$, $\operatorname{ord}(t) = 7$, $Q = \langle t \rangle = \{f_{[1],b}\}$ has index $3$, and $x^{-1}t^kx = t^{a'k}$ for $x = f_{a,b}$; hence $Q$ is normal.
   - (iii) $\theta_c(t^k) = \omega^{ck}$ defines a one-dimensional character of $Q$, and ${}^{x}\theta_c = \theta_{a'c}$ for $x = f_{a,b}$.
   - (iv) If $7 \nmid c$, then $\operatorname{Ind}_Q^{G_{21}} \theta_c \in \operatorname{Irr}(G_{21})$ has degree $3$, vanishes off $Q$, and takes the value $\omega^{ck} + \omega^{2ck} + \omega^{4ck}$ at $t^k$; moreover $\operatorname{Ind} \theta_c = \operatorname{Ind} \theta_{2c} = \operatorname{Ind} \theta_{4c}$.
   - (v) $\lambda_m(f_{[2^j],b}) = \omega_3^{mj}$ ($j \in \{0, 1, 2\}$) defines a one-dimensional character, and $\lambda_0, \lambda_1, \lambda_2$ are distinct.
   - (vi) With $\nu = \omega + \omega^2 + \omega^4$ and $\nu' = \omega^3 + \omega^5 + \omega^6$, $\nu + \nu' = -1$, $\nu\nu' = 2$, $\nu \ne \nu'$, and $\operatorname{Irr}(G_{21}) = \{\lambda_0, \lambda_1, \lambda_2, \operatorname{Ind} \theta_1, \operatorname{Ind} \theta_3\}$, five distinct characters of degrees $1, 1, 1, 3, 3$; the last two take the values $\nu$, $\nu'$ at $t$.
3. (Induction to $A_5$) In this item $\chi$, $\psi$ are the irreducible characters of $S_5$ from its character table (not those of $S_4$ in (1)); $\gamma$, $\mathcal{D}_1, \dots, \mathcal{D}_5$, $\alpha$, $\beta$, $\eta_1$, $\eta_2$, $C$, $D$, $\lambda_0, \lambda_1, \lambda_2$ are those of the corresponding entries. Let $H_4 = \{\sigma \in A_5 : \sigma(5) = 5\}$ and let $r(\sigma)$ be the restriction of $\sigma$ to $\{1, 2, 3, 4\}$; these names and $\kappa_k$, $\zeta_k$ below are local to this entry.
   - (i) $H_4$ is a subgroup of order $12$ consisting of $i$ and the permutations of $D$ and $C$; it meets $\mathcal{D}_2$ in the three of $D$, $\mathcal{D}_3$ in the eight of $C$, and does not meet $\mathcal{D}_4$, $\mathcal{D}_5$. The map $r : H_4 \to A_4$ is a group isomorphism.
   - (ii) For $k = 0, 1, 2$ let $\kappa_k = \lambda_k \circ r$, and let $\kappa_3 = \chi|_{H_4} - u_{H_4}$. All four are characters of representations of $H_4$; $\kappa_3$ takes the values $3$, $-1$, $0$ at $i$, on $H_4 \cap \mathcal{D}_2$, on $H_4 \cap \mathcal{D}_3$.
   - (iii) $\operatorname{Ind}_{H_4}^{A_5} \kappa_0 = u_{A_5} + \chi|_{A_5}$, $\operatorname{Ind}_{H_4}^{A_5} \kappa_1 = \operatorname{Ind}_{H_4}^{A_5} \kappa_2 = \psi|_{A_5}$, and $\operatorname{Ind}_{H_4}^{A_5} \kappa_3 = \chi|_{A_5} + \psi|_{A_5} + \eta_1 + \eta_2$.
   - (iv) $\omega_5 + \omega_5^4 = -\beta$ and $\omega_5^2 + \omega_5^3 = -\alpha$.
   - (v) $\langle \gamma \rangle$ is a subgroup with $5$ elements, and for $k \in \{0, \dots, 4\}$, $\zeta_k(\gamma^j) = \omega_5^{jk}$ defines a one-dimensional character. Inducing to $A_5$ gives $u_{A_5} + \psi|_{A_5} + \eta_1 + \eta_2$ for $k = 0$, $\chi|_{A_5} + \psi|_{A_5} + \eta_1$ for $k = 1, 4$, and $\chi|_{A_5} + \psi|_{A_5} + \eta_2$ for $k = 2, 3$.
:::

## 직관

(1)은 [[frobenius-reciprocity|프로베니우스 상호법칙]]을 그대로 쓰는 계산입니다. $H$ 위의 함수를 유도한 것이 $S_4$의 기약 지표 $\psi$를 몇 번 품는지는 $H$ 위에서 그 함수와 $\psi|_H$의 내적이고, $H$의 원소 여섯 개가 $S_4$의 어느 켤레류에 드는지만 알면 이 내적은 표에서 바로 셀 수 있습니다.

(2)에서 $G_{21}$은 정수 $7$로 나눈 나머지 위에서 "$2$, $4$, $1$배 하고 옮기는" 함수들입니다. 옮기기만 하는 원소들 $Q$는 원소 $7$개인 정규부분군이고, 그 1차원 지표 $\theta_c$를 $G_{21}$의 원소로 켤레를 취하면 $c$가 $2c$, $4c$로 바뀝니다. $7 \nmid c$이면 $\theta_c$가 움직이므로 [[induction-from-a-normal-subgroup|정규부분군에서의 유도]]에 의해 유도한 지표가 기약이고, $c$가 $\{1, 2, 4\}$와 $\{3, 6, 5\}$의 두 무리로 나뉘어 $3$차원 기약 지표가 둘 나옵니다.

(3)은 다시 상호법칙의 계산입니다. $A_5$의 기약 지표 다섯의 값은 모두 실수이고, 부분군의 원소가 $A_5$의 어느 켤레류에 드는지만 알면 내적이 나옵니다. $5$를 고정하는 원소들의 부분군 $H_4$에는 길이 $5$인 순환치환이 없고 $\eta_1$과 $\eta_2$는 $\mathcal{D}_1$, $\mathcal{D}_2$, $\mathcal{D}_3$에서 값이 같으므로 둘이 같은 계수로 나오지만, $\langle \gamma \rangle$의 $\zeta_1, \dots, \zeta_4$에서는 $\gamma$와 $\gamma^2$가 서로 다른 켤레류 $\mathcal{D}_4$, $\mathcal{D}_5$에 들어 $\eta_1$과 $\eta_2$가 갈립니다. 어느 쪽이 나오는지는 $\omega_5 + \omega_5^4$가 $-\beta$와 $-\alpha$ 가운데 어느 것인지로 정해지고, 그것은 $\cos(2\pi/5) > 0$이 정합니다.

## 증명

:::idea
(1)은 [[frobenius-reciprocity|상호법칙]]의 (2)로 계수를 셉니다. (2)는 일차함수의 합성 공식 $f_{a,b} \circ f_{c,d} = f_{ac,\,ad+b}$에서 모든 것이 나오고, 기약성은 정규부분군에서의 유도의 (1), 기약 지표가 그것뿐이라는 것은 차원의 제곱의 합이 $21$이라는 것으로 봅니다. (3)은 부분군의 원소를 $A_5$의 켤레류로 나누고 상호법칙의 (2)로 계수를 셉니다.
:::

:::proof
**(1)의 (i).** $i(4) = 4$이고, $\sigma(4) = \tau(4) = 4$이면 $(\sigma\tau)(4) = 4$, $\sigma^{-1}(4) = 4$이므로 [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $H$는 부분군이다. [[character-table-of-s4|S₄ 의 지표표]]의 (1)에 의해 $S_4 = \{i\} \cup T \cup D \cup C \cup F$이다. $D$와 $F$의 원소는 그 목록에서 모두 $4$를 옮기고, $T$의 원소 가운데 $4$를 고정하는 것은 $(1\ 2)$, $(1\ 3)$, $(2\ 3)$이며, $C$([[alternating-group|교대군]]의 (5)의 목록)의 원소 가운데 $4$를 고정하는 것은 $(1\ 2\ 3)$, $(1\ 3\ 2)$이다. 따라서 $H$는 적은 여섯 원소이다.

**(1)의 (ii)–(iv)의 계산.** $f$가 $S_4$ 위의 실숫값 류함수를 $H$로 제한한 것이고 $\psi \in \operatorname{Irr}(S_4)$이면, 지표표의 값은 모두 정수이므로 켤레가 값을 바꾸지 않고, (i)과 $f$, $\psi$가 $S_4$의 켤레류 위에서 상수라는 것에 의해
$$
\begin{aligned}
&\langle f, \psi|_H \rangle_H \\
&\quad = \tfrac{1}{6}\bigl(f(i)\psi(i) + 3 f((1\ 2))\psi(T) \\
&\qquad\quad + 2 f((1\ 2\ 3))\psi(C)\bigr)
\end{aligned}
$$
이다. 여기서 $\psi(T)$, $\psi(C)$는 그 켤레류에서의 값이다. $u_H = u_{S_4}|_H$이므로 함수 $u_H$, $\operatorname{sgn}|_H$, $\xi|_H$는 모두 이 꼴이고, $(i, (1\ 2), (1\ 2\ 3))$에서의 값은 차례로 $(1, 1, 1)$, $(1, -1, 1)$, $(2, 0, -1)$이다. 지표표의 $(\{i\}, T, C)$ 열의 값 $u_{S_4} = (1, 1, 1)$, $\operatorname{sgn} = (1, -1, 1)$, $\chi = (3, 1, 0)$, $\operatorname{sgn}\chi = (3, -1, 0)$, $\xi = (2, 0, -1)$을 넣으면 $\langle f, \psi|_H \rangle_H$는 다음과 같다.

| $f$ | $u_{S_4}$ | $\operatorname{sgn}$ | $\chi$ | $\operatorname{sgn}\chi$ | $\xi$ |
|---|---|---|---|---|---|
| $u_H$ | $1$ | $0$ | $1$ | $0$ | $0$ |
| $\operatorname{sgn}\vert_H$ | $0$ | $1$ | $0$ | $1$ | $0$ |
| $\xi\vert_H$ | $0$ | $0$ | $1$ | $1$ | $1$ |

예를 들어 $f = \xi|_H$, $\psi = \chi$이면 $\frac{1}{6}(2 \cdot 3 + 3 \cdot 0 \cdot 1 + 2 \cdot (-1) \cdot 0) = 1$이다.

세 함수는 모두 $H$의 표현의 지표이다. $u_H$는 자명한 표현의 지표이고([[character-of-a-representation|표현의 지표]]의 (5)의 (ii)), $\operatorname{sgn}|_H$와 $\xi|_H$는 $\operatorname{sgn}$, $\xi$를 지표로 갖는 $S_4$의 표현을 $H$로 제한한 표현의 지표이다(상호법칙의 (3)의 (i)). 그러므로 [[character-of-induced-representation|유도 표현의 지표]]의 (5)에 의해 그 유도는 유도 표현의 지표이고, [[irreducible-characters|기약 지표 전체]]의 (5)에 의해 $\psi \in \operatorname{Irr}(S_4)$에 걸친 $\langle \operatorname{Ind}_H^{S_4} f, \psi \rangle_{S_4}\, \psi$의 합과 같다. 상호법칙의 (2)에 의해 $\langle \operatorname{Ind}_H^{S_4} f, \psi \rangle_{S_4} = \langle f, \psi|_H \rangle_H$이므로, 표의 각 행이 (ii), (iii), (iv)의 분해를 준다. 마지막으로 $\langle \xi|_H, \xi|_H \rangle_H = \frac{1}{6}(4 + 0 + 2) = 1$이므로 [[irreducibility-criterion|기약 판정]]의 (3)과 기약 지표 전체의 (2)에 의해 $\xi|_H \in \operatorname{Irr}(H)$이다.

**(2)의 (i).** $[1][1] = [1]$, $[2][4] = [8] = [1]$이므로 $a'$이 정해진다. [[integers-modulo-n|법 n의 정수]]의 (2), (3)에 의해
$$
\begin{aligned}
f_{a,b}(f_{c,d}(x)) &= a(cx + d) + b \\
&= (ac)x + (ad + b)
\end{aligned}
$$
이고, $[2][2] = [4]$, $[2][4] = [1]$, $[4][4] = [16] = [2]$이므로 $M$은 곱셈에 닫혀 있다. 따라서 $f_{a,b} \circ f_{c,d} = f_{ac,\,ad+b} \in G_{21}$이다. $f_{[1],[0]}$은 항등함수이고, $f_{[a'], -[a']b} \circ f_{a,b}$와 $f_{a,b} \circ f_{[a'], -[a']b}$는 합성 공식에 의해 $f_{[1],[0]}$이므로($[a'] \in M$) $f_{a,b}$는 전단사이고 그 역함수 $f_{[a'], -[a']b}$는 $G_{21}$에 든다. 부분군 판정법의 (1)에 의해 $G_{21}$은 $S_{\mathbb{Z}_7}$의 부분군이다. $f_{a,b}([0]) = b$, $f_{a,b}([1]) = a + b$이므로 $f_{a,b}$는 $(a, b)$를 정하고, 법 n의 정수의 (1)에 의해 $|M| = 3$, $|\mathbb{Z}_7| = 7$이므로 $|G_{21}| = 21$이다. $(u \circ t)([0]) = [2]$이고 $(t \circ u)([0]) = [1]$이므로 $u \circ t \ne t \circ u$이다.

**(2)의 (ii).** 합성 공식에 의해 $f_{[1],[k]} \circ f_{[1],[l]} = f_{[1],[k+l]}$이고 $f_{[1],[0]}$은 항등원이므로, [[power-in-a-group|군의 거듭제곱]]의 정의와 (2)를 써서 $k$에 대한 귀납으로 자연수 $k$에서 $t^k = f_{[1],[k]}$이고, $t^{-k} = (t^k)^{-1} = f_{[1],[-k]}$이다. $t^k = e$인 것은 정확히 $[k] = [0]$, 곧 $7 \mid k$일 때이므로 $\operatorname{ord}(t) = 7$이다. 모든 $b \in \mathbb{Z}_7$은 어떤 정수 $k$의 $[k]$이므로 $\langle t \rangle = \{f_{[1],b} : b \in \mathbb{Z}_7\}$이고, 원소가 $7$개이므로 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $[G_{21} : Q] = 21/7 = 3$이다. $x = f_{a,b}$이면 합성 공식에 의해
$$
\begin{aligned}
x^{-1}t^kx &= f_{[a'], -[a']b} \circ f_{a,\, b + [k]} \\
&= f_{[1],\, [a']b + [a'k] - [a']b} = t^{a'k}
\end{aligned}
$$
이다. 이것이 $Q$에 드므로 [[normal-subgroup|정규부분군]]의 (1)에 의해 $Q$는 정규부분군이다.

**(2)의 (iii).** $t^k = t^l$이면 $7 \mid k - l$이고 [[roots-of-unity|1 의 거듭제곱근]]의 (1)에 의해 $\omega^{ck} = \omega^{cl}$이므로 $\theta_c$가 정해진다. $\theta_c(t^kt^l) = \omega^{c(k+l)} = \theta_c(t^k)\theta_c(t^l)$이고 $\theta_c(e) = 1$이므로 [[linear-characters|1차원 지표]]의 (1)에 의해 $\theta_c$는 1차원 지표이다. $x = f_{a,b}$이면 (ii)에 의해 ${}^{x}\theta_c(t^k) = \theta_c(t^{a'k}) = \omega^{a'ck} = \theta_{a'c}(t^k)$이다.

**(2)의 (iv).** $7 \nmid c$이고 $x = f_{a,b} \notin Q$, 곧 $a \ne [1]$이라 하자. 그러면 $a' \in \{2, 4\}$이고 $a' - 1 \in \{1, 3\}$이다. ${}^{x}\theta_c = \theta_c$이면 $t$에서 $\omega^{a'c} = \omega^{c}$이므로 1 의 거듭제곱근의 (1)에 의해 $7 \mid (a' - 1)c$이다. $7$은 [[prime-number|소수]]이고 $7 \nmid a' - 1$이므로 $\gcd(7, a' - 1) = 1$이고, [[coprime-divides-product|서로소이면 곱을 나눌 때 다른 인수를 나눈다]]에 의해 $7 \mid c$가 되어 어긋난다. 따라서 모든 $x \in G_{21} - Q$에서 ${}^{x}\theta_c \ne \theta_c$이다. $\theta_c \in \operatorname{Irr}(Q)$이고(1차원 지표의 (3)) 1차원 지표의 (2)에 의해 $\theta_c$는 $Q$의 $1$차원 표현의 지표이므로, [[induction-from-a-normal-subgroup|정규부분군에서의 유도]]의 (1)에 의해 그 유도 표현은 기약이고, 유도 표현의 지표의 (5)에 의해 그 지표 $\operatorname{Ind}_Q^{G_{21}} \theta_c$는 $\operatorname{Irr}(G_{21})$의 원소이다. 유도 표현의 지표의 (4)의 (i)에 의해 $e$에서의 값은 $3$이고, (4)의 (iii)에 의해 $Q$ 밖에서 $0$이다. $t^k$에서는 (4)의 (iii)의 둘째 식과 (ii), (iii)에 의해
$$
\begin{aligned}
&(\operatorname{Ind}_Q^{G_{21}} \theta_c)(t^k) \\
&\quad = \frac{1}{7} \sum_{a \in M} \sum_{b \in \mathbb{Z}_7} \omega^{a'ck} \\
&\quad = \omega^{ck} + \omega^{4ck} + \omega^{2ck}
\end{aligned}
$$
이다. 첫째 등호에서는 $(a, b)$를 $f_{a,b}$로 보내는 전단사 $M \times \mathbb{Z}_7 \to G_{21}$로 합을 옮겼다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3), (9)). 끝으로 $u = f_{[2],[0]}$, $u^2 = f_{[4],[0]}$이므로 (iii)에 의해 ${}^{u}\theta_c = \theta_{4c}$, ${}^{u^2}\theta_c = \theta_{2c}$이고, 정규부분군에서의 유도의 (3)에 의해 세 유도는 같다.

**(2)의 (v).** $[2^0] = [1]$, $[2^1] = [2]$, $[2^2] = [4]$이므로 $M$의 원소는 $j \in \{0, 1, 2\}$인 $[2^j]$로 정확히 한 번씩 쓰이고, $\lambda_m$이 정해진다. $[2^3] = [8] = [1]$이므로 $[2^j][2^{j'}]$은 $j + j'$을 $3$으로 나눈 나머지 $r$에 대한 $[2^r]$이고, $\omega_3^3 = 1$이므로 $\omega_3^{m(j + j')} = \omega_3^{mr}$이다. 합성 공식에서 $f_{a,b} \circ f_{c,d}$의 첫째 첨자는 $ac$이므로 $\lambda_m$은 곱을 곱으로 보내고 $\lambda_m(e) = 1$이다. 1차원 지표의 (1)에 의해 $\lambda_m$은 1차원 지표이다. $\lambda_m(u) = \omega_3^m$이고 1 의 거듭제곱근의 (1)에 의해 $1$, $\omega_3$, $\omega_3^2$은 서로 다르므로 $\lambda_0$, $\lambda_1$, $\lambda_2$는 서로 다르다.

**(2)의 (vi).** 1 의 거듭제곱근의 (6)에 의해 $1 + \omega + \cdots + \omega^6 = 0$이므로 $\nu + \nu' = -1$이다. $\omega^7 = 1$을 써서 전개하면
$$
\begin{aligned}
\nu\nu' &= (\omega^4 + \omega^6 + 1) + (\omega^5 + 1 + \omega) \\
&\quad + (1 + \omega^2 + \omega^3) \\
&= 3 + (-1) = 2
\end{aligned}
$$
이다. $\nu = \nu'$이면 $\nu = -\tfrac{1}{2}$이고 $\nu\nu' = \tfrac{1}{4} \ne 2$이므로 $\nu \ne \nu'$이다. (iv)에 의해 $\operatorname{Ind}_Q^{G_{21}} \theta_1$과 $\operatorname{Ind}_Q^{G_{21}} \theta_3$의 $t$에서의 값은 $\omega + \omega^2 + \omega^4 = \nu$와 $\omega^3 + \omega^6 + \omega^{12} = \nu'$이므로($\omega^{12} = \omega^5$) 둘은 다르다. 1차원 지표의 (3)에 의해 $\lambda_m \in \operatorname{Irr}(G_{21})$이고 $d_{\lambda_m} = 1$이며, 두 유도는 $d = 3$이므로 적은 다섯은 서로 다르다. 그 $d$의 제곱의 합은 $1 + 1 + 1 + 9 + 9 = 21 = |G_{21}|$이므로 [[regular-representation-decomposition|정칙 표현의 분해]]의 (4)에 의해 이 다섯이 $\operatorname{Irr}(G_{21})$ 전체이다.

**(3)의 (i).** $i(5) = 5$이고, $\sigma(5) = \tau(5) = 5$이면 $(\sigma\tau)(5) = 5$, $\sigma^{-1}(5) = 5$이며 $A_5$는 $S_5$의 부분군이므로([[alternating-group|교대군]]의 (1)) [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $H_4$는 $A_5$의 부분군이다. [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 (2)에 의해 $A_5 = \mathcal{C}_1 \cup \mathcal{C}_3 \cup \mathcal{C}_4 \cup \mathcal{C}_7$이고, 그 (1)에 의해 $\mathcal{C}_7$은 길이 $5$인 순환치환 전체, $\mathcal{C}_4$는 길이 $3$인 순환치환 전체, $\mathcal{C}_3$은 서로 다른 $a, b, c, d$의 $(a\ b)(c\ d)$ 전체이다. 길이 $5$인 순환치환은 $X$의 모든 원소를 옮기므로 $H_4$에 들지 않는다. $(a\ b\ c)$가 $5$를 고정하는 것은 정확히 $5 \notin \{a, b, c\}$일 때이고, 그런 순환치환은 $\{1, 2, 3, 4\}$의 길이 $3$인 순환치환으로서 교대군의 (8)에 의해 $C$의 여덟 원소이다. $(a\ b)(c\ d)$가 $5$를 고정하는 것은 정확히 $\{a, b, c, d\} = \{1, 2, 3, 4\}$일 때이고, $\{1, 2, 3, 4\}$를 원소 두 개씩의 두 쌍으로 나누는 방법은 $\{1, 2\}, \{3, 4\}$와 $\{1, 3\}, \{2, 4\}$와 $\{1, 4\}, \{2, 3\}$의 셋이므로 그런 치환은 $D$의 세 원소이다. 교대군의 (5)에 의해 이 열두 치환은 서로 다르므로 $|H_4| = 12$이다. 켤레류의 (3)에 의해 $\mathcal{D}_2 = \mathcal{C}_3$, $\mathcal{D}_3 = \mathcal{C}_4$이고 $\mathcal{D}_4 \cup \mathcal{D}_5 = \mathcal{C}_7$이므로 교집합에 대한 주장이 나온다.

$\sigma \in H_4$이면 $\sigma$는 단사이고 $\sigma(5) = 5$이므로 $x \in \{1, 2, 3, 4\}$에서 $\sigma(x) \ne 5$이다. 따라서 $r(\sigma)$는 $\{1, 2, 3, 4\}$에서 자기 자신으로 가는 단사, 곧 전단사이고, 그 순환치환 꼴은 $\sigma$와 같으므로 $r$는 $H_4$의 열두 원소를 $A_4 = \{i\} \cup C \cup D$(교대군의 (5))의 열두 원소로 하나씩 보낸다. 곧 $r : H_4 \to A_4$는 전단사이다. $\sigma, \tau \in H_4$이고 $x \in \{1, 2, 3, 4\}$이면 $\tau(x) \in \{1, 2, 3, 4\}$이므로 $r(\sigma\tau)(x) = \sigma(\tau(x)) = (r(\sigma) \circ r(\tau))(x)$이다. 따라서 $r$는 군 동형사상이다.

**(3)의 (ii).** $k \le 2$라 하자. [[character-table-of-a4|A₄ 의 지표표]]의 (2)에 의해 $\lambda_k$는 $A_4$의 1차원 지표이므로, [[linear-characters|1차원 지표]]의 (2)에 의해 $\lambda_k$를 지표로 갖는 $A_4$의 $1$차원 표현 $(\mathbb{C}^1, \rho)$가 있다. [[representation-examples|표현의 예]]의 (5)에 의해 $(\mathbb{C}^1, \rho \circ r)$는 $H_4$의 표현이고, [[character-of-a-representation|표현의 지표]]의 정의에 의해 그 지표의 $h \in H_4$에서의 값은 $\rho(r(h))$의 대각합, 곧 $\lambda_k(r(h))$이다. 따라서 $\kappa_k$는 $H_4$의 표현의 지표이다. A₄ 의 지표표의 (2)의 표에 의해 $\lambda_k$는 $i$와 $D$에서 $1$이고, (1)의 두 켤레류 $\operatorname{cl}((1\ 2\ 3))$, $\operatorname{cl}((1\ 3\ 2))$(원소가 $4$개씩이고 합집합이 $C$이다)에서 각각 $\omega_3^k$, $\omega_3^{2k}$이다. 그러므로 $\kappa_k$는 $i$와 $H_4 \cap \mathcal{D}_2$에서 $1$이고, $H_4 \cap \mathcal{D}_3$ 위의 값의 합은 $4\omega_3^k + 4\omega_3^{2k}$이다. 이것은 $k = 0$이면 $8$이고, $k = 1, 2$이면 $\omega_3^3 = 1$에 의해 $4(\omega_3 + \omega_3^2)$이며 [[roots-of-unity|1 의 거듭제곱근]]의 (6)에 의해 $1 + \omega_3 + \omega_3^2 = 0$이므로 $-4$이다.

A₄ 의 지표표의 (2)의 $3$차원 기약 지표는 $i$, $D$, $C$에서 차례로 $3$, $-1$, $0$이고, $A_4$의 어떤 표현의 지표이다([[irreducible-characters|기약 지표 전체]]의 정의). 앞 문단과 같이 $r$로 끌어올리면 $i$, $H_4 \cap \mathcal{D}_2$, $H_4 \cap \mathcal{D}_3$에서 차례로 $3$, $-1$, $0$인 $H_4$의 표현의 지표가 된다. 한편 [[character-table-of-s5|S₅ 의 지표표]]의 (3)에 의해 $\chi$는 $\mathcal{C}_1$, $\mathcal{C}_3$, $\mathcal{C}_4$에서 차례로 $4$, $0$, $1$이므로, $\kappa_3 = \chi|_{H_4} - u_{H_4}$는 $i$, $H_4 \cap \mathcal{D}_2$, $H_4 \cap \mathcal{D}_3$에서 $3$, $-1$, $0$이다. 두 함수는 $H_4$의 모든 원소에서 같으므로 $\kappa_3$은 $H_4$의 표현의 지표이다.

**(3)의 (iii).** [[character-table-of-a5|A₅ 의 지표표]]의 (3)에 의해 $\operatorname{Irr}(A_5) = \{u_{A_5}, \chi|_{A_5}, \psi|_{A_5}, \eta_1, \eta_2\}$이고 그 값은 모두 실수이다. $\varphi \in \operatorname{Irr}(A_5)$이고 $\varphi(\mathcal{D}_j)$가 $\mathcal{D}_j$에서의 값이라 하면, (i)과 켤레가 실수를 바꾸지 않는다는 것([[complex-conjugate|켤레복소수]]의 (4))에 의해
$$
\begin{aligned}
&\langle \kappa, \varphi|_{H_4} \rangle_{H_4} \\
&\quad = \tfrac{1}{12}\Bigl(\kappa(i)\varphi(\mathcal{D}_1) \\
&\qquad + \varphi(\mathcal{D}_2) \sum_{h \in H_4 \cap \mathcal{D}_2} \kappa(h) \\
&\qquad + \varphi(\mathcal{D}_3) \sum_{h \in H_4 \cap \mathcal{D}_3} \kappa(h)\Bigr)
\end{aligned}
$$
이다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (7)의 (ii)). (ii)의 값과 지표표의 $(\mathcal{D}_1, \mathcal{D}_2, \mathcal{D}_3)$ 열의 값 $u_{A_5} = (1, 1, 1)$, $\chi|_{A_5} = (4, 0, 1)$, $\psi|_{A_5} = (5, 1, -1)$, $\eta_1 = \eta_2 = (3, -1, 0)$을 넣으면 $\langle \kappa, \varphi|_{H_4} \rangle_{H_4}$는 다음과 같다.

| $\kappa$ | $u_{A_5}$ | $\chi\vert_{A_5}$ | $\psi\vert_{A_5}$ | $\eta_1$ | $\eta_2$ |
|---|---|---|---|---|---|
| $\kappa_0$ | $1$ | $1$ | $0$ | $0$ | $0$ |
| $\kappa_1$, $\kappa_2$ | $0$ | $0$ | $1$ | $0$ | $0$ |
| $\kappa_3$ | $0$ | $1$ | $1$ | $1$ | $1$ |

예를 들어 $\kappa = \kappa_1$, $\varphi = \psi|_{A_5}$이면 $\frac{1}{12}(5 + 1 \cdot 3 + (-1)(-4)) = 1$이고, $\kappa = \kappa_3$, $\varphi = \eta_1$이면 $\frac{1}{12}(3 \cdot 3 + (-1)(-3) + 0) = 1$이다. (ii)에 의해 각 $\kappa$는 $H_4$의 표현의 지표이므로, (1)의 증명과 같이 [[character-of-induced-representation|유도 표현의 지표]]의 (5), 기약 지표 전체의 (5), [[frobenius-reciprocity|상호법칙]]의 (2)에 의해 표의 각 행이 (iii)의 분해를 준다.

**(3)의 (iv).** $\omega = \omega_5$, $s = \omega + \omega^4$라 하자. 1 의 거듭제곱근의 (2)에 의해 $\omega^5 = 1$이므로 $s^2 = \omega^2 + 2 + \omega^8 = \omega^2 + \omega^3 + 2$이고, (6)에 의해 $\omega + \omega^2 + \omega^3 + \omega^4 = -1$이므로 $s^2 + s = 1$이다. 따라서 $(-s)^2 - (-s) - 1 = 0$이고, A₅ 의 지표표의 (2)에 의해 $-s \in \{\alpha, \beta\}$이다.

1 의 거듭제곱근의 (2)에 의해 $\omega \in \mathbb{T}$이고 $\omega^4 = \omega^{-1}$이므로, [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $\omega^4 = \overline{\omega}$이다. 켤레복소수의 (3)에 의해 $s = \omega + \overline{\omega}$는 실수 $2\operatorname{Re}\omega$이고, $\omega = \exp(2\pi i / 5)$이므로 [[cosine-and-sine|코사인과 사인]]의 정의에 의해 $\operatorname{Re}\omega = \cos(2\pi/5)$이다. [[definition-of-pi|원주율]]의 (1)에 의해 $0 < \pi/2$이므로 $0 \le 2\pi/5 < \pi/2$이고, 그 (2)의 (ii)에 의해 $\cos(2\pi/5) > 0$이다. 따라서 $s > 0$이다. 한편 $\sqrt{5} \ge 0$([[square-root-exists|제곱근의 존재]])이므로 $\alpha > 0$이고 $-s < 0$이다. 그러므로 $-s \ne \alpha$이고 $-s = \beta$, 곧 $\omega + \omega^4 = -\beta$이다. 또 $\omega^2 + \omega^3 = -1 - s = -1 + \beta = -\alpha$이다(A₅ 의 지표표의 (2)의 $\alpha + \beta = 1$).

**(3)의 (v).** 켤레류의 (6)에 의해 $i = \gamma^0$, $\gamma$, $\gamma^2$, $\gamma^3$, $\gamma^4$는 서로 다르고 $\gamma^5 = i$이다. 따라서 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $\operatorname{ord}(\gamma)$는 $5$를 나누고 $1$이 아니므로 $5$이며, 그 (3)에 의해 $\gamma^j = \gamma^l$인 것은 정확히 $5 \mid j - l$일 때이다. 그러므로 $\langle \gamma \rangle = \{\gamma^j : 0 \le j \le 4\}$는 원소가 $5$개이고, 1 의 거듭제곱근의 (1)에 의해 $\omega_5^{jk}$는 $\gamma^j$에만 기대므로 $\zeta_k$가 정해진다. (2)의 (iii)의 증명과 같이 $\zeta_k$는 곱을 곱으로 보내고 $\zeta_k(i) = 1$이므로 1차원 지표의 (1)에 의해 1차원 지표이고, 1차원 지표의 (2)에 의해 $\langle \gamma \rangle$의 $1$차원 표현의 지표이다.

$\varphi \in \operatorname{Irr}(A_5)$라 하자. 켤레류의 (6)에 의해 $\gamma, \gamma^4 \in \mathcal{D}_4$이고 $\gamma^2, \gamma^3 \in \mathcal{D}_5$이므로, $\varphi$가 실숫값이라는 것과 상호법칙의 (2)에 의해
$$
\begin{aligned}
&\langle \operatorname{Ind}_{\langle \gamma \rangle}^{A_5} \zeta_k, \varphi \rangle_{A_5} \\
&\quad = \tfrac{1}{5}\bigl(\varphi(\mathcal{D}_1) + (\omega_5^k + \omega_5^{4k})\varphi(\mathcal{D}_4) \\
&\qquad\quad + (\omega_5^{2k} + \omega_5^{3k})\varphi(\mathcal{D}_5)\bigr)
\end{aligned}
$$
이다. $\omega_5^5 = 1$과 (iv)에 의해 두 괄호의 값은 $k = 0$이면 $2$, $2$이고, $k = 1, 4$이면 $-\beta$, $-\alpha$이며($\omega_5^{16} = \omega_5$, $\omega_5^{8} = \omega_5^3$, $\omega_5^{12} = \omega_5^2$), $k = 2, 3$이면 $-\alpha$, $-\beta$이다($\omega_5^{6} = \omega_5$, $\omega_5^{8} = \omega_5^3$, $\omega_5^{9} = \omega_5^4$, $\omega_5^{12} = \omega_5^2$). 지표표의 $(\mathcal{D}_1, \mathcal{D}_4, \mathcal{D}_5)$ 열의 값 $u_{A_5} = (1, 1, 1)$, $\chi|_{A_5} = (4, -1, -1)$, $\psi|_{A_5} = (5, 0, 0)$, $\eta_1 = (3, \alpha, \beta)$, $\eta_2 = (3, \beta, \alpha)$와 A₅ 의 지표표의 (2)의 $\alpha + \beta = 1$, $\alpha\beta = -1$, $\alpha^2 + \beta^2 = 3$을 넣으면 내적은 다음과 같다.

| $k$ | $u_{A_5}$ | $\chi\vert_{A_5}$ | $\psi\vert_{A_5}$ | $\eta_1$ | $\eta_2$ |
|---|---|---|---|---|---|
| $0$ | $1$ | $0$ | $1$ | $1$ | $1$ |
| $1$, $4$ | $0$ | $1$ | $1$ | $1$ | $0$ |
| $2$, $3$ | $0$ | $1$ | $1$ | $0$ | $1$ |

예를 들어 $k = 1$, $\varphi = \eta_1$이면 $\frac{1}{5}(3 - \beta\alpha - \alpha\beta) = \frac{1}{5}(3 + 2) = 1$이고, $\varphi = \eta_2$이면 $\frac{1}{5}(3 - \beta^2 - \alpha^2) = 0$이다. (iii)과 같이 표의 각 행이 (v)의 분해를 준다. $\blacksquare$
:::

## 예시와 반례

:::example[원소가 pq 개인 군의 정리와 맞춰 보기]
$G_{21}$은 원소가 $3 \cdot 7$개인 비아벨군이므로 [[characters-of-groups-of-order-pq|원소가 pq 개인 비아벨군의 기약 지표]]에 $p = 3$, $q = 7$을 넣을 수 있습니다. 그 정리가 말하는 원소 $7$개인 부분군은 $Q$이고, 1차원 지표 $3$개와 $3$차원 기약 지표 $(7 - 1)/3 = 2$개는 (2)의 (v), (vi)의 수와 같습니다. 그 정리의 (4)대로 두 $3$차원 지표는 $Q$의 1차원 지표를 유도한 것입니다.
:::

:::example[상호법칙의 따름정리의 차원 셈으로 확인하기]
[[frobenius-reciprocity-consequences|상호법칙의 따름정리]]의 (2)는 유도 표현에 나타나는 기약 지표의 개수와 차원을 곱해 더하면 $[G : H] \cdot \dim W$라고 말합니다. (1)에서 $[S_4 : H] = 4$이므로 (ii), (iii)은 $1 + 3 = 4$, (iv)는 $3 + 3 + 2 = 4 \cdot 2$입니다. (2)의 (iv)에서는 $[G_{21} : Q] \cdot 1 = 3$이고 유도한 지표 하나가 차원 $3$입니다. (3)에서는 $[A_5 : H_4] = 5$이므로 (iii)은 $1 + 4 = 5$, $5$, $4 + 5 + 3 + 3 = 5 \cdot 3$이고, $[A_5 : \langle \gamma \rangle] = 12$이므로 (v)는 $1 + 5 + 3 + 3 = 12$와 $4 + 5 + 3 = 12$입니다.
:::

:::counterexample[7 이 c 를 나누면 유도한 지표는 기약이 아니다]
$7 \mid c$이면 [[roots-of-unity|1 의 거듭제곱근]]의 (1)에 의해 모든 정수 $k$에서 $\omega^{ck} = 1$이므로 $\theta_c = \theta_0 = u_Q$이고, ${}^{x}\theta_0 = \theta_0$이므로 [[induction-from-a-normal-subgroup|정규부분군에서의 유도]]의 (1)에 의해 유도한 표현은 기약이 아닙니다. 실제로 [[frobenius-reciprocity|상호법칙]]의 (2)에 의해 $\langle \operatorname{Ind}_Q^{G_{21}} u_Q, \lambda_m \rangle_{G_{21}} = \langle u_Q, \lambda_m|_Q \rangle_Q$이고, $Q$의 원소는 첫째 첨자가 $[1] = [2^0]$이라 $\lambda_m|_Q = u_Q$이므로 이 값은 $1$입니다. 차원이 $3$이므로 $\operatorname{Ind}_Q^{G_{21}} u_Q = \lambda_0 + \lambda_1 + \lambda_2$입니다. (2)의 (iv)의 가정 $7 \nmid c$가 쓰이는 곳입니다.
:::

## 확인 질문

:::check[$\operatorname{Ind}_Q^{G_{21}} \theta_2$의 $t$에서의 값은 무엇인가?]
(2)의 (iv)에 의해 $\omega^2 + \omega^4 + \omega^8 = \omega^2 + \omega^4 + \omega = \nu$입니다. $\theta_2 = {}^{u^2}\theta_1$이므로 $\operatorname{Ind}_Q^{G_{21}} \theta_1$과 같은 지표입니다.
:::

:::check[(3)의 (iii)에서 $\kappa_1$을 유도한 표현은 기약 표현인가?]
그렇습니다. (3)의 (iii)에 의해 그 지표는 $\psi|_{A_5}$이고, [[character-table-of-a5|A₅ 의 지표표]]의 (3)에 의해 이것은 $\operatorname{Irr}(A_5)$의 원소이므로 [[irreducible-characters|기약 지표 전체]]의 (2)에 의해 그 표현은 기약입니다. $\kappa_3$을 유도한 표현의 지표는 서로 다른 기약 지표 넷의 합이므로 기약 지표 전체의 (1)에 의해 제곱 노름이 $4$이고, [[irreducibility-criterion|기약 판정]]의 (3)에 의해 기약이 아닙니다.
:::

:::check[(1)의 (ii)를 $e$에서의 값으로 확인하라]
[[character-of-induced-representation|유도 표현의 지표]]의 (4)의 (i)에 의해 $(\operatorname{Ind}_H^{S_4} u_H)(e) = [S_4 : H] \cdot 1 = 4$이고, $u_{S_4} + \chi$의 $e$에서의 값은 $1 + 3 = 4$입니다.
:::
