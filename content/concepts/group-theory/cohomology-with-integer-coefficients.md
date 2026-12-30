---
title: 유한군의 정수 계수 코호몰로지
title_en: Cohomology of Finite Groups with Integer Coefficients
aliases: [정수 계수 2차 코호몰로지, 유리수 계수 코호몰로지, H²(G ℤ)와 ℚ/ℤ 로의 준동형, integral cohomology of finite groups, second cohomology with integer coefficients]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 유한군이 정수에 자명하게 작용할 때 유리수 계수 코호몰로지는 1차부터 0이고, 그래서 정수 계수 코호몰로지는 ℚ/ℤ 계수 코호몰로지를 한 차수 올린 것이다. 정수 계수 1차는 0이고, 2차는 군에서 ℚ/ℤ 로 가는 준동형의 군이며 원소의 개수는 군을 교환자 부분군으로 나눈 몫의 원소의 개수이다. 준동형마다 2-코사이클과 정수의 군에 의한 확대를 식으로 적는다.
requires: [rational-numbers-field, quotient-group, g-module, cohomology-groups-of-a-group, long-exact-sequence-in-group-cohomology, commutator-subgroup, split-extension, low-degree-cocycles, external-direct-product, divisible-module, group-order-annihilates-cohomology, homomorphism-through-a-quotient, subgroup-criteria, commutator-subgroups-of-permutation-groups, cohomology-of-infinite-cyclic-groups]
proof: full
sources:
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.4절, Proposition 2.14 pp.21–22"
    checked: original
    note: "출처는 유한군의 테이트 코호몰로지로 적는다. 1차부터는 보통의 코호몰로지와 같으므로 (1), (2)와 (4)의 동형이 출처에 있다. 출처는 (1)을 원소가 하나인 부분군으로의 제한과 여제한으로 보이고, 이 항목은 유한군의 위수가 코호몰로지를 없앤다는 정리로 보인다. (3)은 출처가 1차에서 쓰는 짧은 완전열을 모든 n ≥ 1 에 쓴 것이다. 이 항목은 연결 준동형의 값을 코사이클 x_χ 로 적고, 그것으로 (5)와 (6)을 이끌어 낸다. 출처의 0차 테이트 코호몰로지는 이 항목에서 다루지 않는다."
  - ref: class-field-theory-lean
    loc: "FiniteCyclic/UpDown.lean:492–499 (evenTrivialInt)"
    checked: original
    note: "원소가 N개인 순환군이 ℤ 에 자명하게 작용할 때 0 이 아닌 짝수 차수의 코호몰로지가 ℤ/Nℤ 와 동형이라는 것이다. 순환군의 H²(G, ℤ) 를 묻는 첫째 확인 질문은 차수가 2 인 경우와 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 유한군이고 $e$가 그 항등원이라 하자. $\mathbb{Q}$는 [[rational-numbers-field|유리수체]]의 덧셈군이고, $\mathbb{Q}/\mathbb{Z}$는 그 부분군 $\mathbb{Z}$에 대한 [[quotient-group|몫군]]이다. $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{Q}/\mathbb{Z}$를 모두 자명한 [[g-module|G-가군]]으로 본다. $Z^n$, $H^n$, $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이고, $G$-가군의 짧은 완전열과 연결 준동형은 [[long-exact-sequence-in-group-cohomology|군 코호몰로지의 긴 완전열]]의 것이다. 교환자 부분군 $\langle \operatorname{Comm}(G) \rangle$는 [[commutator-subgroup|교환자 부분군]]의 것이고, 군의 짧은 완전열과 갈라짐은 [[split-extension|군의 짧은 완전열과 갈라짐]]의 것이다.

[[low-degree-cocycles|낮은 차수의 코사이클]]의 (4)에 의해 $Z^1(G, \mathbb{Q}/\mathbb{Z})$는 $G$에서 $\mathbb{Q}/\mathbb{Z}$로의 군 준동형 전체에 값마다의 덧셈을 준 군이다. $\chi \in Z^1(G, \mathbb{Q}/\mathbb{Z})$와 $g \in G$에 대하여 $q + \mathbb{Z} = \chi(g)$이고 $0 \le q < 1$인 유리수 $q$가 정확히 하나 있다. 그것을 $\tilde{\chi}(g)$로 쓰고, $g, h \in G$에서
$$
\begin{aligned}
x_\chi(g, h) &= \tilde{\chi}(g) + \tilde{\chi}(h) \\
&\quad - \tilde{\chi}(gh)
\end{aligned}
$$
로 정한다.

다음이 성립한다.

1. (유리수 계수) $n \ge 1$이면 $H^n(G, \mathbb{Q}) = \{0\}$이다.
2. (1차) $H^1(G, \mathbb{Z}) = \{0\}$이다. 곧 $G$에서 $\mathbb{Z}$로의 군 준동형은 값이 $0$뿐인 것 하나이다.
3. (한 차수 올리기) 포함 함수와 표준 준동형은 $G$-가군의 짧은 완전열
   $$
   0 \to \mathbb{Z} \to \mathbb{Q} \to \mathbb{Q}/\mathbb{Z} \to 0
   $$
   을 준다. 그 연결 준동형을 $\delta^n$이라 하면, $n \ge 1$일 때
   $$
   \begin{aligned}
   &\delta^n : H^n(G, \mathbb{Q}/\mathbb{Z}) \\
   &\quad \to H^{n+1}(G, \mathbb{Z})
   \end{aligned}
   $$
   는 동형사상이다.
4. (2차) $\chi \in Z^1(G, \mathbb{Q}/\mathbb{Z})$이면 $x_\chi$의 값은 $0$이나 $1$이고 $x_\chi \in Z^2(G, \mathbb{Z})$이며 $\delta^1[\chi] = [x_\chi]$이다. $\chi$를 $[x_\chi]$로 보내는 함수
   $$
   Z^1(G, \mathbb{Q}/\mathbb{Z}) \to H^2(G, \mathbb{Z})
   $$
   는 군의 동형사상이다.
5. (원소의 개수) $H^2(G, \mathbb{Z})$는 유한군이고 원소의 개수는 $|G/\langle \operatorname{Comm}(G) \rangle|$이다. 따라서 $H^2(G, \mathbb{Z}) = \{0\}$인 것은 정확히 $G = \langle \operatorname{Comm}(G) \rangle$일 때이다.
6. (준동형이 주는 확대) $\chi \in Z^1(G, \mathbb{Q}/\mathbb{Z})$에 대하여
   $$
   \begin{aligned}
   E_\chi &= \{(q, g) \in \mathbb{Q} \times G : \\
   &\qquad q + \mathbb{Z} = \chi(g)\}
   \end{aligned}
   $$
   는 [[external-direct-product|직곱]] $\mathbb{Q} \times G$의 부분군이다. $j(m) = (m, e)$와 $\pi(q, g) = g$는 군의 짧은 완전열
   $$
   1 \to \mathbb{Z} \xrightarrow{\ j\ } E_\chi \xrightarrow{\ \pi\ } G \to 1
   $$
   을 주고, $j(\mathbb{Z})$의 원소는 $E_\chi$의 모든 원소와 교환된다. $s_\chi(g) = (\tilde{\chi}(g), g)$로 두면 $\pi(s_\chi(g)) = g$이고 모든 $g, h \in G$에서
   $$
   \begin{aligned}
   &s_\chi(g)\,s_\chi(h) \\
   &\quad = j(x_\chi(g, h))\,s_\chi(gh)
   \end{aligned}
   $$
   이다. 이 짧은 완전열이 갈라지는 것은 정확히 $\chi$의 값이 $0$뿐일 때이다.
:::

:::english
Let $G$ be a finite group with identity element $e$. $\mathbb{Q}$ is the additive group of the field of rational numbers, and $\mathbb{Q}/\mathbb{Z}$ is its quotient group by the subgroup $\mathbb{Z}$. Regard $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{Q}/\mathbb{Z}$ as trivial $G$-modules. $Z^n$, $H^n$ and $[f]$ are those of the entry on cohomology groups, and short exact sequences of $G$-modules and connecting homomorphisms are those of the entry on the long exact sequence. The commutator subgroup $\langle \operatorname{Comm}(G) \rangle$ is that of its own entry, and short exact sequences of groups and splittings are those of the entry on short exact sequences of groups.

By (4) of the entry on cocycles in low degrees, $Z^1(G, \mathbb{Q}/\mathbb{Z})$ is the set of all group homomorphisms from $G$ to $\mathbb{Q}/\mathbb{Z}$ with addition value by value. For $\chi \in Z^1(G, \mathbb{Q}/\mathbb{Z})$ and $g \in G$ there is exactly one rational number $q$ with $q + \mathbb{Z} = \chi(g)$ and $0 \le q < 1$. Write $\tilde{\chi}(g)$ for it, and for $g, h \in G$ define
$$
\begin{aligned}
x_\chi(g, h) &= \tilde{\chi}(g) + \tilde{\chi}(h) \\
&\quad - \tilde{\chi}(gh).
\end{aligned}
$$

The following hold.

1. (Rational coefficients) $H^n(G, \mathbb{Q}) = \{0\}$ for $n \ge 1$.
2. (Degree 1) $H^1(G, \mathbb{Z}) = \{0\}$. In other words, the only group homomorphism from $G$ to $\mathbb{Z}$ is the one whose only value is $0$.
3. (Raising the degree by one) The inclusion and the canonical homomorphism give a short exact sequence of $G$-modules
   $$
   0 \to \mathbb{Z} \to \mathbb{Q} \to \mathbb{Q}/\mathbb{Z} \to 0.
   $$
   If $\delta^n$ are its connecting homomorphisms, then for $n \ge 1$
   $$
   \begin{aligned}
   &\delta^n : H^n(G, \mathbb{Q}/\mathbb{Z}) \\
   &\quad \to H^{n+1}(G, \mathbb{Z})
   \end{aligned}
   $$
   is an isomorphism.
4. (Degree 2) If $\chi \in Z^1(G, \mathbb{Q}/\mathbb{Z})$, then the values of $x_\chi$ are $0$ or $1$, $x_\chi \in Z^2(G, \mathbb{Z})$ and $\delta^1[\chi] = [x_\chi]$. The function
   $$
   Z^1(G, \mathbb{Q}/\mathbb{Z}) \to H^2(G, \mathbb{Z})
   $$
   sending $\chi$ to $[x_\chi]$ is an isomorphism of groups.
5. (Number of elements) $H^2(G, \mathbb{Z})$ is a finite group with $|G/\langle \operatorname{Comm}(G) \rangle|$ elements. Hence $H^2(G, \mathbb{Z}) = \{0\}$ if and only if $G = \langle \operatorname{Comm}(G) \rangle$.
6. (The extension given by a homomorphism) For $\chi \in Z^1(G, \mathbb{Q}/\mathbb{Z})$ the set
   $$
   \begin{aligned}
   E_\chi &= \{(q, g) \in \mathbb{Q} \times G : \\
   &\qquad q + \mathbb{Z} = \chi(g)\}
   \end{aligned}
   $$
   is a subgroup of the direct product $\mathbb{Q} \times G$. The functions $j(m) = (m, e)$ and $\pi(q, g) = g$ give a short exact sequence of groups
   $$
   1 \to \mathbb{Z} \xrightarrow{\ j\ } E_\chi \xrightarrow{\ \pi\ } G \to 1,
   $$
   and the elements of $j(\mathbb{Z})$ commute with all elements of $E_\chi$. If $s_\chi(g) = (\tilde{\chi}(g), g)$, then $\pi(s_\chi(g)) = g$ and for all $g, h \in G$
   $$
   \begin{aligned}
   &s_\chi(g)\,s_\chi(h) \\
   &\quad = j(x_\chi(g, h))\,s_\chi(gh).
   \end{aligned}
   $$
   This short exact sequence splits if and only if the only value of $\chi$ is $0$.
:::

## 직관

유한군의 코호몰로지에서 $1$차부터의 원소는 군의 위수를 곱하면 $0$이 됩니다. $\mathbb{Q}$에서는 군의 위수로 나눌 수 있으므로 그런 원소가 $0$밖에 없습니다. $\mathbb{Z} \subseteq \mathbb{Q}$의 가운데가 이렇게 비어 있으니, $\mathbb{Z}$의 코호몰로지는 몫 $\mathbb{Q}/\mathbb{Z}$의 코호몰로지를 한 차수 올린 것이 됩니다. 특히 $2$차는 준동형을 세는 문제로 바뀝니다.

$x_\chi$는 덧셈에서 받아올림하는 수입니다. $\chi(g)$를 $0$ 이상 $1$ 미만의 유리수로 적고 두 개를 더하면 $1$ 이상이 될 수 있는데, $1$ 이상이면 $x_\chi(g, h) = 1$이고 $1$보다 작으면 $0$입니다. (6)의 확대 $E_\chi$는 받아올린 수를 버리지 않고 모아 두는 군입니다. $\chi$의 값을 $\mathbb{Q}/\mathbb{Z}$에서 읽는 대신 $\mathbb{Q}$에서 읽으므로 $G$의 원소 하나 위에 정수만큼 많은 원소가 놓입니다.

## 증명

:::idea
$\mathbb{Q}$ 계수가 $1$차부터 $\{0\}$이라는 것을 $0 \to \mathbb{Z} \to \mathbb{Q} \to \mathbb{Q}/\mathbb{Z} \to 0$의 긴 완전열에 넣는다. $x_\chi$는 $\chi$의 들어올림 $\tilde{\chi}$의 코경계이다.
:::

:::hint
$\tilde{\chi} : G \to \mathbb{Q}$는 $\chi$의 들어올림이다. $g$가 자명하게 작용할 때 $(d^1\tilde{\chi})(g, h)$를 적어 본다.
:::

:::hint
(6)에서 갈라짐 $s : G \to E_\chi$가 있으면 $s(g) = (r(g), g)$이고 $r$는 $G$에서 $\mathbb{Q}$로의 준동형이다. 그런 준동형은 몇 개인가?
:::

:::proof
$q + \mathbb{Z} = \chi(g)$이고 $0 \le q < 1$인 유리수 $q$가 정확히 하나 있다는 것은 [[divisible-module|나눌 수 있는 가군]]의 (5)의 (ii)에 있다.

**(1)** $\mathbb{Q}$는 체 $\mathbb{Q}$ 위의 벡터공간의 덧셈군이고 $\mathbb{Q}$에서 $|G| \cdot 1 \ne 0$이므로 [[group-order-annihilates-cohomology|유한군의 위수는 코호몰로지를 없앤다]]의 (3)의 (ii)이다.

**(2)** 낮은 차수의 코사이클의 (4)에 의해, 준동형 $f : G \to \mathbb{Z}$를 $[f]$로 보내는 함수는 준동형의 군에서 $H^1(G, \mathbb{Z})$로의 동형사상이다. 유한군의 위수는 코호몰로지를 없앤다의 (2)에 의해 $|G| \cdot [f] = 0$이므로 $|G| \cdot f = 0$이고, 정수 $f(g)$는 $|G|f(g) = 0$을 만족하므로 $0$이다.

**(3)** 포함 함수 $\mathbb{Z} \to \mathbb{Q}$는 단사, 표준 준동형 $\mathbb{Q} \to \mathbb{Q}/\mathbb{Z}$는 전사이고 그 핵은 $\mathbb{Z}$이다. 세 가군이 모두 자명하므로 둘은 $G$-준동형이다. 따라서 $G$-가군의 짧은 완전열이고, $G$가 유한군이므로 군 코호몰로지의 긴 완전열의 (가)가 성립한다. $n \ge 1$이면 (1)에 의해 $H^n(G, \mathbb{Q})$와 $H^{n+1}(G, \mathbb{Q})$가 $\{0\}$이므로 그 (6)의 (ii)에 의해 $\delta^n$은 동형사상이다.

**(4)** $\chi$가 준동형이므로 $x_\chi(g, h) + \mathbb{Z} = \chi(g) + \chi(h) - \chi(gh) = 0$이고, 따라서 $x_\chi(g, h)$는 정수이다. $0 \le \tilde{\chi}(g) + \tilde{\chi}(h) < 2$이고 $0 \le \tilde{\chi}(gh) < 1$이므로 $-1 < x_\chi(g, h) < 2$이다. 곧 $x_\chi(g, h)$는 $0$이나 $1$이다.

$\tilde{\chi} : G \to \mathbb{Q}$를 표준 준동형과 이어서 하면 $\chi$이고, 작용이 자명하므로 $g\tilde{\chi}(h) - \tilde{\chi}(gh) + \tilde{\chi}(g) = x_\chi(g, h)$이다. 군 코호몰로지의 긴 완전열의 (4)의 (ii)에 의해 $x_\chi \in Z^2(G, \mathbb{Z})$이고 $\delta^1[\chi] = [x_\chi]$이다. 낮은 차수의 코사이클의 (4)에 의해 $\chi$를 $[\chi]$로 보내는 함수는 $Z^1(G, \mathbb{Q}/\mathbb{Z})$에서 $H^1(G, \mathbb{Q}/\mathbb{Z})$로의 동형사상이고, (3)에 의해 $\delta^1$은 동형사상이므로 둘을 이은 것도 동형사상이다.

**(5)** $N = \langle \operatorname{Comm}(G) \rangle$이라 하자. $\mathbb{Q}/\mathbb{Z}$가 아벨군이므로 교환자 부분군의 (5)에 의해 모든 $\chi \in Z^1(G, \mathbb{Q}/\mathbb{Z})$에서 $N \subseteq \operatorname{Ker} \chi$이다. [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)에 의해 $\chi = \psi \circ \pi_N$인 준동형 $\psi : G/N \to \mathbb{Q}/\mathbb{Z}$가 정확히 하나 있고, 거꾸로 준동형 $\psi : G/N \to \mathbb{Q}/\mathbb{Z}$마다 $\psi \circ \pi_N$은 준동형이다. 따라서 $Z^1(G, \mathbb{Q}/\mathbb{Z})$의 원소는 $G/N$에서 $\mathbb{Q}/\mathbb{Z}$로의 준동형과 하나씩 대응한다. 교환자 부분군의 (3)에 의해 $G/N$은 유한 아벨군이므로, 나눌 수 있는 가군의 (4)의 (ii)에 의해 그 개수는 $|G/N|$이다. (4)에 의해 $H^2(G, \mathbb{Z})$의 원소의 개수도 $|G/N|$이다. 이것이 $1$인 것은 정확히 $N = G$일 때이다.

**(6)** $(q, g), (q', g') \in E_\chi$이면 $(q - q') + \mathbb{Z} = \chi(g) - \chi(g') = \chi(gg'^{-1})$이므로 $(q, g)(q', g')^{-1} = (q - q', gg'^{-1}) \in E_\chi$이다. $\chi(e) = 0$이므로 $(0, e) \in E_\chi$이다. 따라서 [[subgroup-criteria|부분군 판정법]]의 (2)에 의해 $E_\chi$는 부분군이다.

정수 $m$에서 $m + \mathbb{Z} = 0 = \chi(e)$이므로 $j(m) \in E_\chi$이고, $j$는 단사인 준동형이다. $\pi$는 직곱의 둘째 성분을 읽는 것이므로 준동형이다. $\tilde{\chi}$의 정의에 의해 $s_\chi(g) \in E_\chi$이고 $\pi(s_\chi(g)) = g$이므로 $\pi$는 전사이다. $(q, e) \in E_\chi$인 것은 $q + \mathbb{Z} = 0$, 곧 $q \in \mathbb{Z}$라는 것이므로 $\operatorname{Ker} \pi = j(\mathbb{Z})$이다. 따라서 군의 짧은 완전열이다. $(m, e)(q, g) = (m + q, g) = (q, g)(m, e)$이므로 $j(\mathbb{Z})$의 원소는 $E_\chi$의 모든 원소와 교환된다. 또
$$
\begin{aligned}
&s_\chi(g)\,s_\chi(h) \\
&\quad = (\tilde{\chi}(g) + \tilde{\chi}(h), gh) \\
&\quad = (x_\chi(g, h) + \tilde{\chi}(gh), gh) \\
&\quad = j(x_\chi(g, h))\,s_\chi(gh)
\end{aligned}
$$
이다.

$s : G \to E_\chi$가 갈라짐이면 $s(g) = (r(g), g)$인 준동형 $r : G \to \mathbb{Q}$가 있다. 낮은 차수의 코사이클의 (4)와 (1)에 의해 $G$에서 $\mathbb{Q}$로의 준동형은 값이 $0$뿐인 것 하나이므로 $r = 0$이고, $s(g) \in E_\chi$이므로 $\chi(g) = 0 + \mathbb{Z} = 0$이다. 거꾸로 $\chi$의 값이 $0$뿐이면 $g$를 $(0, g)$로 보내는 함수가 갈라짐이다.
:::

## 예시와 반례

:::example[원소가 둘인 군]
$G = \{e, \sigma\}$이면 $\mathbb{Q}/\mathbb{Z}$로의 준동형은 $\chi(\sigma) = 0$인 것과 $\chi(\sigma) = \frac{1}{2} + \mathbb{Z}$인 것, 둘입니다. 뒤의 $\chi$에서 $x_\chi(\sigma, \sigma) = \frac{1}{2} + \frac{1}{2} - 0 = 1$이고 나머지 세 값은 $0$입니다.

$E_\chi$의 원소는 $(m, e)$와 $(m + \frac{1}{2}, \sigma)$($m$은 정수)이고, 정수 $i$에서 $(\frac{1}{2}, \sigma)^i = (\frac{i}{2}, \sigma^i)$이므로 $E_\chi$는 $(\frac{1}{2}, \sigma)$가 생성하는 무한 순환군입니다. 이 확대는 $\mathbb{Z}$를 짝수로 나누어 $\mathbb{Z}_2$를 얻는 것과 같은 모양입니다.
:::

:::example[세 원소의 대칭군]
$S_3$의 교환자 부분군은 $A_3$이고 $|S_3/A_3| = 2$이므로 (5)에 의해 $H^2(S_3, \mathbb{Z})$의 원소는 $2$개입니다. $0$이 아닌 원소는 홀치환을 $\frac{1}{2} + \mathbb{Z}$로, 짝치환을 $0$으로 보내는 준동형에 대응합니다.
:::

:::example[2차가 사라지는 군]
원소가 다섯인 집합의 교대군 $A_5$는 [[commutator-subgroups-of-permutation-groups|대칭군과 교대군의 교환자 부분군]]의 (2)에 의해 자기 자신이 교환자 부분군입니다. 따라서 (5)에 의해 $H^2(A_5, \mathbb{Z}) = \{0\}$입니다. (2)와 함께 보면 $A_5$의 정수 계수 코호몰로지는 $1$차와 $2$차가 모두 $\{0\}$입니다.
:::

:::counterexample[무한군에서는 성립하지 않는다]
$G$가 무한 순환군이고 $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{Q}/\mathbb{Z}$에 자명하게 작용한다고 합시다. [[cohomology-of-infinite-cyclic-groups|무한 순환군의 코호몰로지]]의 (4)에 의해 $H^1(G, \mathbb{Q}) \cong \mathbb{Q}$이고 $H^1(G, \mathbb{Z}) \cong \mathbb{Z}$이므로 (1)과 (2)가 성립하지 않습니다. 그 (3)에 의해 $H^2(G, \mathbb{Z}) = \{0\}$이지만 $H^1(G, \mathbb{Q}/\mathbb{Z}) \cong \mathbb{Q}/\mathbb{Z}$는 $\{0\}$이 아니므로 (3)도 성립하지 않습니다.
:::

## 확인 질문

:::check[$G$가 원소가 $m$개인 순환군이면 $H^2(G, \mathbb{Z})$의 원소는 몇 개인가?]
$m$개입니다. 순환군은 아벨군이라 교환자 부분군의 원소가 하나이므로 (5)에 의해 $|G| = m$입니다.
:::

:::check[$E_\chi$에서 $s_\chi$가 준동형인 것은 언제인가?]
$\chi$의 값이 $0$뿐일 때입니다. $s_\chi$가 준동형이면 갈라짐이므로 (6)에 의해 $\chi$의 값이 $0$뿐이고, 거꾸로 그때는 $\tilde{\chi}$의 값도 $0$뿐이라 $s_\chi(g) = (0, g)$입니다.
:::
