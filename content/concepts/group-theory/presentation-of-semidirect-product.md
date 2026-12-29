---
title: 반직곱의 표시
title_en: Presentations of Semidirect Products
aliases: [반직곱의 생성원과 관계, 두 순환군의 반직곱의 표시, presentation of a semidirect product, presentation of a split metacyclic group]
kind: theorem
field: group-theory
msc: ["20F05", "20E22"]
level: undergrad
summary: 두 군의 표시를 알면 반직곱의 표시를 적을 수 있다. 두 표시의 생성원과 관계를 모으고, H 의 생성원으로 N 의 생성원을 켤레하면 무엇이 되는지를 관계로 더하면 된다. 특히 a 의 n 제곱과 b 의 m 제곱이 1 이고 b 가 a 를 a 의 r 제곱으로 옮긴다는 관계로 정한 군의 원소의 개수를 모든 정수 r 에서 구한다.
requires: [semidirect-product, semidirect-product-examples, group-presentation, free-group, universal-property-of-free-groups, normal-closure, presentations-of-abelian-group-examples, subgroup-generated-by-a-subset, group-homomorphism, group-isomorphism, greatest-common-divisor, bezout-identity, power-in-a-group, congruence-modulo-n, number-groups, infinite-dihedral-group, automorphism-group-of-a-group, group]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Semidirect Products 절의 소절 External Semidirect Products (subsec-external-sdps)의 이면체군의 예, source/main.ptx:9176–9226; 소절 Groups of Order pq (subsec-order-pq), Theorem 'Classification for Groups of Order pq' (thm-order-pq)의 증명 끝, source/main.ptx:9655–9656; 부록 Qualifying Exams, May 2022, Section I: Group Theory, Problem 2, 24038–24099"
    checked: original
    note: "출처의 예는 n번째 이면체군의 관계를 반직곱에서 확인하고 원소의 개수를 세어 동형임을 보인다. 이 항목의 (2)에서 m = 2, r = −1 인 경우이다. 출처는 뒤의 증명에서 순환군들의 반직곱의 표시를 숙제 문제로 돌린다. 24092줄의 풀이는 원소가 27개인 비아벨군의 표시로 ⟨a, b | a³ = b⁹ = 1, bab⁻¹ = a²⟩ 를 적는다. (3)에 n = 3, m = 9, r = 2 를 넣으면 gcd(3, 2⁹ − 1) = gcd(3, 511) = 1 이므로 이 표시로 정한 군의 원소는 9개이다. 반례 '관계에 적은 지수가 위수가 되지 않는 표시'와 같은 현상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
표시 $\langle S \mid R \rangle$, 류 $\overline{g}$, 관계 "$u = v$", "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이다. 자유군 $F(S)$와 $\kappa_S$는 [[free-group|자유군]]의 것이고, 함수 $\varphi$가 정하는 준동형 $\widehat{\varphi}$는 [[universal-property-of-free-groups|자유군의 보편 성질]]의 것이다. $S \subseteq U$이면 $F(S) \subseteq F(U)$이다(자유군의 (6)). $N \rtimes_\alpha H$는 [[semidirect-product|반직곱]]의 것이다.

1. (반직곱의 표시) $N$, $H$가 [[group|군]]이고 $\alpha : H \to \operatorname{Aut}(N)$이 [[group-homomorphism|준동형]]이라 하자. $S \cap T = \emptyset$이고, $N$은 $\varphi : S \to N$으로 표시 $\langle S \mid R \rangle$을, $H$는 $\psi : T \to H$로 표시 $\langle T \mid R' \rangle$을 갖는다고 하자. 또 $t \in T$, $s \in S$마다 $w_{t,s} \in F(S)$가 함수 $T \times S \to F(S)$로 주어지고 모든 $t$, $s$에서
   $$\widehat{\varphi}(w_{t,s}) = \alpha(\psi(t))(\varphi(s))$$
   라 하자. $Q$를 모든 $t \in T$, $s \in S$에 대한 관계 "$tst^{-1} = w_{t,s}$" 전체의 집합이라 하면, $N \rtimes_\alpha H$는 $s \in S$에서 $(\varphi(s), e_H)$, $t \in T$에서 $(e_N, \psi(t))$를 값으로 하는 함수로 표시
   $$\langle S \cup T \mid R \cup R' \cup Q \rangle$$
   를 갖는다.
2. (두 유한 순환군) $n$, $m$이 자연수이고 $r$이 $r^m \equiv 1 \pmod n$인 정수라 하자. [[semidirect-product-examples|반직곱의 예]]의 (1)의 군 $\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$은 $a$에서 $([1], [0])$, $b$에서 $([0], [1])$을 값으로 하는 함수로 표시
   $$
   \begin{aligned}
   \langle a, b \mid{} &a^n = 1,\ b^m = 1, \\
   &bab^{-1} = a^r \rangle
   \end{aligned}
   $$
   을 갖는다. 이 표시로 정한 군의 원소는 $0 \le i \le n - 1$, $0 \le j \le m - 1$인 정수의 쌍 $(i, j)$에 대한 $\overline{a}^{\,i}\,\overline{b}^{\,j}$이고, 이 $nm$개는 서로 다르다.
3. (임의의 정수 $r$) $n$, $m$이 자연수이고 $r$이 정수라 하자. $d = \gcd(n, r^m - 1)$로 두면, (2)의 표시로 정한 군은 표시
   $$
   \begin{aligned}
   \langle a, b \mid{} &a^d = 1,\ b^m = 1, \\
   &bab^{-1} = a^r \rangle
   \end{aligned}
   $$
   로 정한 군과 같고, $\mathbb{Z}_d \rtimes_r \mathbb{Z}_m$과 동형이며 원소가 정확히 $dm$개이다. 특히 원소가 $nm$개인 것은 정확히 $r^m \equiv 1 \pmod n$일 때이고, 그렇지 않으면 $nm$개보다 적다.
:::

:::english
Presentations $\langle S \mid R \rangle$, classes $\overline{g}$, relations "$u = v$" and "having a presentation via $\varphi$" are as in the entry on presentations; $F(S)$ is the free group and $\widehat{\varphi}$ the homomorphism determined by $\varphi$. If $S \subseteq U$ then $F(S) \subseteq F(U)$.

1. (Presentation of a semidirect product) Let $N$, $H$ be groups and $\alpha : H \to \operatorname{Aut}(N)$ a homomorphism. Let $S \cap T = \emptyset$, let $N$ have the presentation $\langle S \mid R \rangle$ via $\varphi : S \to N$, and let $H$ have the presentation $\langle T \mid R' \rangle$ via $\psi : T \to H$. Suppose a function $T \times S \to F(S)$ is given whose values $w_{t,s}$ satisfy $\widehat{\varphi}(w_{t,s}) = \alpha(\psi(t))(\varphi(s))$ for all $t$, $s$. Let $Q$ be the set of all relations "$tst^{-1} = w_{t,s}$" with $t \in T$, $s \in S$. Then $N \rtimes_\alpha H$ has the presentation $\langle S \cup T \mid R \cup R' \cup Q \rangle$ via the function with value $(\varphi(s), e_H)$ at $s \in S$ and $(e_N, \psi(t))$ at $t \in T$.
2. (Two finite cyclic groups) Let $n$, $m$ be positive integers and $r$ an integer with $r^m \equiv 1 \pmod n$. The group $\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$ has the presentation $\langle a, b \mid a^n = 1, b^m = 1, bab^{-1} = a^r \rangle$ via the function with value $([1], [0])$ at $a$ and $([0], [1])$ at $b$. The elements of the group given by this presentation are $\overline{a}^{\,i}\,\overline{b}^{\,j}$ for the pairs $(i, j)$ of integers with $0 \le i \le n - 1$, $0 \le j \le m - 1$, and these $nm$ elements are distinct.
3. (Arbitrary $r$) Let $n$, $m$ be positive integers, $r$ an integer and $d = \gcd(n, r^m - 1)$. The group given by the presentation in (2) is the same as the group given by $\langle a, b \mid a^d = 1, b^m = 1, bab^{-1} = a^r \rangle$; it is isomorphic to $\mathbb{Z}_d \rtimes_r \mathbb{Z}_m$ and has exactly $dm$ elements. In particular it has $nm$ elements if and only if $r^m \equiv 1 \pmod n$, and fewer than $nm$ otherwise.
:::

## 직관

반직곱에서 계산할 때 필요한 것은 세 가지입니다. $N$ 안의 계산 규칙, $H$ 안의 계산 규칙, 그리고 $H$의 원소를 $N$의 원소 너머로 옮기는 규칙입니다. 표시도 이 셋을 그대로 적은 것입니다. $R$이 첫째, $R'$이 둘째, $tst^{-1} = w_{t,s}$가 셋째입니다. 셋째 규칙은 생성원끼리만 적으면 충분합니다. $\alpha(h)$가 준동형이고 $\alpha$도 준동형이므로 나머지는 따라 나오기 때문입니다.

(3)은 표시를 적을 때 조심할 점을 보여 줍니다. $a^n = 1$이라고 적었다고 $a$의 위수가 $n$이 되는 것은 아닙니다. 다른 관계들이 힘을 합쳐 더 많은 것을 뭉갤 수 있습니다. $b$로 켤레하는 일을 $m$번 하면 $a$는 $a^{r^m}$이 되는데, $b^m = 1$이므로 $a$는 그대로여야 합니다. 그래서 $a^{r^m - 1} = 1$이 저절로 생깁니다. $r^m \equiv 1 \pmod n$이면 이 등식은 이미 있던 $a^n = 1$에서 나오는 것이라 새로 뭉개지는 것이 없습니다.

## 증명

:::idea
(1)에서는 표시로 정한 군 $P$에서 반직곱으로 가는 준동형을 표시의 보편 성질로, 반직곱에서 $P$로 가는 준동형을 반직곱의 보편 성질로 만들고, 두 합성을 생성원에서 확인한다. (3)에서는 두 관계 집합의 정규닫힘이 같다는 것을 보인 뒤 (2)를 쓴다.
:::

:::hint
$N$과 $H$에서 $P$로 가는 준동형은 $N \cong \langle S \mid R \rangle$과 $H \cong \langle T \mid R' \rangle$을 거쳐 얻습니다.
:::

:::hint
반직곱의 (7)의 (iii)에 의해, 켤레의 조건은 $\varphi(S)$와 $\psi(T)$의 원소에서만 확인하면 됩니다.
:::

:::hint
(3)에서 $\overline{b}^{\,m}\,\overline{a}\,\overline{b}^{\,-m}$을 두 가지로 계산해 보십시오.
:::

:::proof
**(1)** $U = S \cup T$, $G = N \rtimes_\alpha H$, $P = \langle U \mid R \cup R' \cup Q \rangle$이라 하고, $s \in S$에서 $\chi(s) = \iota_1(\varphi(s))$, $t \in T$에서 $\chi(t) = \iota_2(\psi(t))$인 함수를 $\chi : U \to G$라 하자. $S \cap T = \emptyset$이므로 $\chi$는 정의된다.

*$\chi$는 관계를 지킨다.* 자유군의 보편 성질의 (3)의 (i)과 (ii)에 의해 $\widehat{\chi}$를 $F(S)$로 제한한 것은 $\iota_1 \circ \widehat{\varphi}$이고 $F(T)$로 제한한 것은 $\iota_2 \circ \widehat{\psi}$이다. $\varphi$와 $\psi$는 $R$과 $R'$의 관계를 지키므로 $R \cup R'$에서 $\widehat{\chi}$의 값은 항등원이다. 또 반직곱의 (3)에 의해
$$
\begin{aligned}
&\widehat{\chi}(tst^{-1}) \\
&= \iota_2(\psi(t))\,\iota_1(\varphi(s))\,\iota_2(\psi(t))^{-1} \\
&= \iota_1\bigl(\alpha(\psi(t))(\varphi(s))\bigr) \\
&= \iota_1(\widehat{\varphi}(w_{t,s})) = \widehat{\chi}(w_{t,s})
\end{aligned}
$$
이다. 생성원과 관계로 정한 군의 (3)에 의해 모든 $u \in U$에서 $f(\overline{u}) = \chi(u)$인 준동형 $f : P \to G$가 있다.

*반대 방향.* $s$에 $\overline{s} \in P$를 대응시키는 함수 $S \to P$가 정하는 준동형은 $g \in F(S)$를 $\overline{g}$로 보내고, $r \in R$이면 $\overline{r}$은 항등원이다. 따라서 이 함수는 $R$의 관계를 지키고, $N \cong \langle S \mid R \rangle$이므로 모든 $g \in F(S)$에서 $f_1(\widehat{\varphi}(g)) = \overline{g}$인 준동형 $f_1 : N \to P$가 있다. 같은 까닭으로 모든 $g \in F(T)$에서 $f_2(\widehat{\psi}(g)) = \overline{g}$인 준동형 $f_2 : H \to P$가 있다. $t \in T$, $s \in S$이면 $Q$의 관계에서
$$
\begin{aligned}
&f_2(\psi(t))\,f_1(\varphi(s))\,f_2(\psi(t))^{-1} \\
&\quad = \overline{tst^{-1}} = \overline{w_{t,s}} = f_1(\widehat{\varphi}(w_{t,s})) \\
&\quad = f_1\bigl(\alpha(\psi(t))(\varphi(s))\bigr)
\end{aligned}
$$
이다. $\varphi(S)$는 $N$을, $\psi(T)$는 $H$를 생성하므로(생성원과 관계로 정한 군의 (6)), 반직곱의 (7)의 (iii)과 (i)에 의해 $F' \circ \iota_1 = f_1$, $F' \circ \iota_2 = f_2$인 준동형 $F' : G \to P$가 있다.

*서로 역함수이다.* $s \in S$에서 $F'(f(\overline{s})) = f_1(\varphi(s)) = \overline{s}$이고 $t \in T$에서 $F'(f(\overline{t})) = f_2(\psi(t)) = \overline{t}$이다. $\{\overline{u} : u \in U\}$는 $P$를 생성하므로 $F' \circ f$는 항등함수이다. 또 $f(F'(\iota_1(\varphi(s)))) = \iota_1(\varphi(s))$이고 $f(F'(\iota_2(\psi(t)))) = \iota_2(\psi(t))$이다. 이 원소들이 생성하는 부분군은 $\iota_1(N)$과 $\iota_2(H)$를 포함하고, $G$의 모든 원소는 $\iota_1(n)\iota_2(h)$이므로 $G$ 전체이다. 따라서 $f \circ F'$도 항등함수이다. 곧 $f$는 동형사상이다.

**(2)** [[presentations-of-abelian-group-examples|순환군과 ℤ × ℤ 의 표시]]의 (1)의 (i)에 의해 $\mathbb{Z}_n$과 $\mathbb{Z}_m$은 각각 $a$와 $b$에서의 값이 $[1]$인 함수로 표시 $\langle a \mid a^n = 1 \rangle$과 $\langle b \mid b^m = 1 \rangle$을 갖는다. $w_{b,a} = a^r$으로 두면 $\widehat{\varphi}(a^r) = r \cdot [1] = [r] = \alpha_r([1])([1])$이므로 (1)을 쓸 수 있다. (1)의 동형사상은 $\overline{a}^{\,i}\,\overline{b}^{\,j}$을 $([i], [0])([0], [j]) = ([i], [j])$로 보내고, $\mathbb{Z}_n \times \mathbb{Z}_m$의 모든 원소는 진술의 범위의 $(i, j)$에 대한 $([i], [j])$로 정확히 한 번씩 쓰인다.

**(3)** $S = \{a, b\}$라 하고 (2)의 표시의 관계 집합을 $R_n$, $a^n$을 $a^d$으로 바꾼 것을 $R_d$라 하자. $d \mid n$이므로 $a^n = (a^d)^{n'}$($n = dn'$)은 $\operatorname{Ncl}_{F(S)}(R_d)$에 속하고, $R_n \subseteq \operatorname{Ncl}_{F(S)}(R_d)$이다.

거꾸로 $\langle S \mid R_n \rangle$에서 계산한다. $x = \overline{a}$, $y = \overline{b}$라 하면 $yxy^{-1} = x^r$이고, 모든 정수 $k$에서 $yx^ky^{-1} = (yxy^{-1})^k = x^{rk}$이다. 귀납법으로 $j \ge 0$에서 $y^jxy^{-j} = x^{r^j}$이다. $y^m$은 항등원이므로 $x = x^{r^m}$이고, $x^{r^m - 1}$은 항등원이다. $x^n$도 항등원이다. [[bezout-identity|베주 항등식]]에 의해 $d = nk + (r^m - 1)l$인 정수 $k$, $l$이 있으므로 $x^d$은 항등원이다. 곧 $a^d \in \operatorname{Ncl}_{F(S)}(R_n)$이고 $R_d \subseteq \operatorname{Ncl}_{F(S)}(R_n)$이다.

[[normal-closure|정규닫힘]]의 (5)에 의해 두 정규닫힘이 같으므로 두 표시로 정한 군은 같다. $d \mid r^m - 1$이므로 $r^m \equiv 1 \pmod d$이고, (2)를 $d$에 쓰면 이 군은 $\mathbb{Z}_d \rtimes_r \mathbb{Z}_m$과 동형이고 원소가 $dm$개이다. $d \le n$이고, $d = n$인 것은 정확히 $n \mid r^m - 1$일 때이다.
:::

## 예시와 반례

:::example[원소가 12개인 군의 표시]
$n = 3$, $m = 4$, $r = -1$이면 $(-1)^4 = 1$이므로 (2)를 쓸 수 있습니다. 표시 $\langle a, b \mid a^3 = 1,\ b^4 = 1,\ bab^{-1} = a^{-1} \rangle$은 원소가 $12$개인 군 $\mathbb{Z}_3 \rtimes_{-1} \mathbb{Z}_4$를 정합니다. $ba = a^{-1}b$를 써서 $b$를 모두 오른쪽으로 옮기면 어떤 곱이든 $a^ib^j$ 꼴이 됩니다. 예컨대 $(ab)^2 = a(ba)b = a\,a^{-1}b\,b = b^2$입니다.
:::

:::example[무한 이면체군의 표시]
(1)에서 $N = \mathbb{Z}$, $H = \mathbb{Z}_2$, $S = \{a\}$, $R = \emptyset$, $T = \{b\}$, $R' = \{b^2\}$이라 하고 $\alpha([1])$이 $x$를 $-x$로 보낸다고 합시다. $w_{b,a} = a^{-1}$이므로 $\mathbb{Z} \rtimes_\alpha \mathbb{Z}_2$는 표시 $\langle a, b \mid b^2 = 1,\ bab^{-1} = a^{-1} \rangle$을 갖습니다. [[infinite-dihedral-group|무한 이면체군]]의 (4)의 (i)의 표시와 같습니다.
:::

:::counterexample[관계에 적은 지수가 위수가 되지 않는 표시]
$\langle a, b \mid a^5 = 1,\ b^2 = 1,\ bab^{-1} = a^2 \rangle$에서 $r^m - 1 = 2^2 - 1 = 3$이고 $\gcd(5, 3) = 1$입니다. (3)에 의해 이 군의 원소는 $1 \cdot 2 = 2$개이고 $\overline{a}$는 항등원입니다. 직접 보면 $a = b^2ab^{-2} = a^4$이므로 $a^3 = 1$이고, $a^5 = 1$과 함께 $a = a^6a^{-5} = 1$이 됩니다.
:::

## 확인 질문

:::check[$r = 0$이면 (3)의 군은 무엇인가?]
관계 $bab^{-1} = a^0 = 1$에서 $\overline{a}$가 항등원이 됩니다. 식으로도 $r^m - 1 = -1$이므로 $d = \gcd(n, -1) = 1$이고 원소는 $m$개입니다. $\overline{b}$가 생성하는 원소 $m$개인 순환군입니다.
:::

:::check[(1)에서 $\alpha$가 자명한 준동형이면 관계 "$tst^{-1} = w_{t,s}$"는 무엇이 되는가?]
$w_{t,s} = s$로 둘 수 있고 관계는 "$tst^{-1} = s$", 곧 $S$의 원소와 $T$의 원소가 교환한다는 것입니다. 이때 (1)은 직곱의 표시입니다.
:::
