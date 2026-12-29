---
title: 아벨 정규부분군의 여부분군
title_en: Complements of an Abelian Normal Subgroup
aliases: [두 왼쪽 대표계의 차이, 아벨 핵의 슈어–차센하우스 정리, Schur–Zassenhaus theorem for abelian kernels, difference of transversals]
kind: theorem
field: group-theory
msc: ["20D40", "20E22"]
level: undergrad
summary: 유한군 G 의 아벨 정규부분군 N 에 대하여, 두 왼쪽 대표계가 얼마나 다른지를 N 의 원소 하나로 재는 양을 정의하고 그 계산 규칙을 보인다. N 의 원소의 개수와 지표가 서로소이면, 대표계마다 그 양으로 N 의 여부분군이 하나 정해지고, N 의 여부분군은 모두 N 의 원소로 서로 켤레이다.
requires: [group, normal-subgroup, left-coset, lagrange-theorem, schreier-transversal, internal-semidirect-product, sum-over-a-finite-set-in-an-abelian-group, group-action-examples, bezout-identity, order-divides-group-order, laws-of-exponents, subgroup, alternating-group]
proof: full
sources:
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 The Schur--Zassenhaus theorem 절, Lemma (lem:d), schur_zassenhaus.tex:319–351, Theorem [Schur--Zassenhaus] (thm:SchurZassenhaus:abeliano), schur_zassenhaus.tex:433–490, 여부분군의 정의, schur_zassenhaus.tex:353–357"
    checked: original
    note: "(1)과 (2)는 출처의 보조정리 lem:d 의 세 식이다. 출처의 셋째 식은 S = T 인 경우이다. (3)의 존재와 (4)는 출처의 정리이다. 출처는 g 를 d(gT, T) 로 보내는 함수가 1-cocycle 임을 보이고, 그 핵의 원소의 개수를 1-cocycle 의 일반 보조정리로 센다. 이 항목은 그 말을 쓰지 않고 N 과의 교집합과 곱을 직접 구한다. (4)에서 출처는 고정한 대표계 T 의 여부분군으로 다른 여부분군 K 를 옮기고, 이 항목은 두 여부분군을 처음부터 대표계로 쓴다."
  - ref: mathlib4-group-theory
    loc: "Subgroup.smul_diff_smul', Subgroup.smul_diff, Subgroup.eq_one_of_smul_eq_one, Subgroup.exists_smul_eq, Subgroup.isComplement'_stabilizer_of_coprime, SchurZassenhaus.lean:49–63, 82–91, 95–102, 104–113, 115–117"
    checked: original
    note: "출처는 차이가 항등원인 두 대표계를 같다고 보는 몫 위에 G 를 작용시키고, 한 점의 안정자가 여부분군임을 보인다. (3)의 (ii)의 부분군이 그 안정자이다. 앞의 두 정리는 (2)의 (ii)와 (iii)에 해당하고, 출처의 작용의 방향에 맞게 쓰여 있다. 안정자와 N 의 교집합이 자명하다는 것(95–102)과 N 의 원소로 대표계의 차이를 없앨 수 있다는 것(104–113)이 여부분군임을 보이는 두 단계이고, 두 곳 모두 지표를 지수로 하는 거듭제곱이 N 위의 전단사라는 것(powCoprime)을 쓴다."
  - ref: judson-abstract-algebra
    loc: "12.4절 Exercises, 연습문제 15 (a) (p.156)"
    checked: original
    note: "출처의 연습문제는 S₃ 이 A₃ 과 {(1), (1 2)} 의 반직곱임을 보이라고 한다. 예시 '$S_3$의 대표계 하나가 정하는 여부분군'이 같은 군과 같은 정규부분군에서 여부분군 {i, (1 3)} 을 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한 [[group|군]]이고 $e$가 그 항등원이며, $N$이 $G$의 [[normal-subgroup|정규부분군]]이고 아벨군이라 하자. $n = |N|$, $m = [G : N]$으로 둔다. 왼쪽 잉여류 전체의 집합 $G/N$은 [[left-coset|잉여류]], 지표는 [[lagrange-theorem|라그랑주 정리]]의 것이다. $N$의 왼쪽 대표계, 곧 $N$의 왼쪽 잉여류마다 원소를 정확히 하나씩 갖는 $G$의 부분집합은 [[schreier-transversal|슈라이어 대표계]]의 것이고, 그 항목의 (1)의 (vi)에 의해 $N$의 왼쪽 대표계가 있다. 여부분군은 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 것이다.

**두 대표계의 차이.** $S$, $T$가 $N$의 왼쪽 대표계라 하자. $C \in G/N$마다 $S \cap C$와 $T \cap C$의 하나뿐인 원소를 $s_C$, $t_C$로 쓰면 $s_Ct_C^{-1} \in N$이다. $N$의 원소
$$d(S, T) = \prod_{C \in G/N} s_Ct_C^{-1}$$
를 $S$와 $T$의 **차이**라 한다. 오른쪽은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]을 아벨군 $N$에서 곱셈 표기로 쓴 것이다. 그 항목의 합, $0$, 정수배는 여기서 각각 곱, $e$, 거듭제곱이 된다.

다음이 성립한다. $S$, $T$, $U$는 $N$의 왼쪽 대표계이고 $g \in G$이다.

1. (합성) $d(S, T)\,d(T, U) = d(S, U)$이다. 특히 $d(S, S) = e$이고 $d(T, S) = d(S, T)^{-1}$이다.
2. (옮기기)
   - (i) $gS = \{gs : s \in S\}$도 $N$의 왼쪽 대표계이다.
   - (ii) $d(gS, gT) = g\,d(S, T)\,g^{-1}$이다.
   - (iii) $x \in N$이면 $d(xS, T) = x^m\,d(S, T)$이다.
3. (여부분군 만들기) $\gcd(n, m) = 1$이라 하자.
   - (i) 각 $x \in N$에 $x^m$을 대응시키는 함수 $N \to N$은 전단사이다.
   - (ii) $H_S = \{g \in G : d(gS, S) = e\}$는 $N$의 여부분군이다. 따라서 $N$의 여부분군이 있다.
   - (iii) $H$가 $N$의 여부분군이면 $H$는 $N$의 왼쪽 대표계이고 $H_H = H$이다.
4. (여부분군은 켤레) $\gcd(n, m) = 1$이고 $H$, $K$가 $N$의 여부분군이면 $xHx^{-1} = K$인 $x \in N$이 있다.

(1)과 (2)에서는 $\gcd(n, m) = 1$을 가정하지 않는다.
:::

:::english
Let $G$ be a finite group with identity $e$, and let $N$ be a normal subgroup of $G$ that is abelian. Put $n = |N|$ and $m = [G : N]$. A left transversal of $N$ is a subset of $G$ containing exactly one element of each left coset of $N$; left transversals of $N$ exist. Complements are those of the entry on internal semidirect products.

**The difference of two transversals.** Let $S$ and $T$ be left transversals of $N$. For $C \in G/N$ write $s_C$ and $t_C$ for the unique elements of $S \cap C$ and $T \cap C$; then $s_Ct_C^{-1} \in N$. The element $d(S, T) = \prod_{C \in G/N} s_Ct_C^{-1}$ of $N$ is called the difference of $S$ and $T$. The right-hand side is the sum over a finite set in the abelian group $N$, written multiplicatively.

The following hold, where $S$, $T$, $U$ are left transversals of $N$ and $g \in G$.

1. (Composition) $d(S, T)\,d(T, U) = d(S, U)$. In particular $d(S, S) = e$ and $d(T, S) = d(S, T)^{-1}$.
2. (Translation)
   - (i) $gS = \{gs : s \in S\}$ is again a left transversal of $N$.
   - (ii) $d(gS, gT) = g\,d(S, T)\,g^{-1}$.
   - (iii) If $x \in N$, then $d(xS, T) = x^m\,d(S, T)$.
3. (Constructing complements) Let $\gcd(n, m) = 1$.
   - (i) The function $N \to N$ sending each $x$ to $x^m$ is bijective.
   - (ii) $H_S = \{g \in G : d(gS, S) = e\}$ is a complement of $N$. Hence $N$ has a complement.
   - (iii) If $H$ is a complement of $N$, then $H$ is a left transversal of $N$ and $H_H = H$.
4. (Complements are conjugate) If $\gcd(n, m) = 1$ and $H$, $K$ are complements of $N$, then $xHx^{-1} = K$ for some $x \in N$.

In (1) and (2) it is not assumed that $\gcd(n, m) = 1$.
:::

## 직관

여부분군은 잉여류마다 대표를 하나씩 고른 집합 가운데 곱에 닫힌 것입니다. 아무렇게나 고른 대표계 $S$는 보통 곱에 닫혀 있지 않습니다. 그래서 $S$를 $g$로 옮긴 $gS$가 $S$와 얼마나 다른지를 잽니다. 잉여류마다 두 대표의 차이는 $N$의 원소이고, $N$이 아벨군이므로 이 차이들을 순서에 신경 쓰지 않고 모두 곱할 수 있습니다. 그 곱이 $d(gS, S)$입니다. "평균해서 보면 $S$를 움직이지 않는" $g$를 모은 것이 $H_S$입니다.

$x \in N$으로 옮기면 $m$개의 잉여류에서 똑같이 $x$만큼 달라지므로 차이는 $x^m$입니다. $n$과 $m$이 서로소이면 $N$에서 $m$제곱은 되돌릴 수 있습니다. 그러므로 어떤 차이든 $N$의 원소로 한 번 옮겨서 없앨 수 있습니다. (3)에서는 $gS$와 $S$의 차이를, (4)에서는 두 여부분군의 차이를 이렇게 없앱니다.

가정이 쓰이는 곳은 다음과 같습니다. $N$이 아벨군이라는 것은 차이를 정의하는 데에, $N$이 정규라는 것은 $s_Ct_C^{-1}$이 $N$에 들고 $x \in N$이 잉여류를 제자리에 두는 데에, 서로소라는 것은 $m$제곱이 전단사라는 데에 쓰입니다.

## 증명

:::idea
$N$의 원소로 대표계를 옮기면 차이가 $m$제곱만큼 바뀐다. $m$제곱이 $N$의 전단사이므로 원하는 차이를 만드는 $x \in N$을 찾을 수 있다.
:::

:::hint
(2)의 (ii)에서 잉여류 $C$에 든 $gS$의 원소는 $S$의 어느 원소에서 왔는지를 먼저 적어 보십시오.
:::

:::hint
(4)에서는 $d(xH, K) = e$인 $x \in N$을 잡고, $y \in xHx^{-1}$이면 $y$가 대표계 $xH$를 자기 자신으로 옮긴다는 것을 쓰십시오.
:::

:::proof
$s_CN = C = t_CN$이므로 잉여류의 (3)에 의해 $t_C^{-1}s_C \in N$이고, $N$이 정규이므로 $s_Ct_C^{-1} = t_C(t_C^{-1}s_C)t_C^{-1} \in N$이다. $G/N$은 원소가 $m$개인 유한집합이므로 $d(S, T)$가 정해진다.

**(1)** $C \in G/N$마다 $(s_Ct_C^{-1})(t_Cu_C^{-1}) = s_Cu_C^{-1}$이다. 유한집합 위의 합의 (4)의 (i)에 의해 $d(S, T)\,d(T, U) = d(S, U)$이다. $d(S, S)$는 모든 값이 $e$인 함수의 곱이므로 그 항목의 (4)의 (iii)에 의해 $e$이다. $U = S$로 두면 $d(S, T)\,d(T, S) = e$이다.

**(2)** [[group-action-examples|군의 작용의 예]]의 (5)에 의해 $G$는 $G/N$에 $g \cdot aN = (ga)N$으로 작용한다. $C \in G/N$이면 $C = g \cdot (g^{-1} \cdot C)$이고, $s \in S$에 대하여 $gs \in C$인 것은 정확히 $s \in g^{-1} \cdot C$일 때이다. 따라서 $gS \cap C$의 원소는 정확히 하나이고 그것은 $g\,s_{g^{-1} \cdot C}$이다. 이것이 (i)이다.

(ii) $C$에 해당하는 인수는 $D = g^{-1} \cdot C$로 두면
$$(gs_D)(gt_D)^{-1} = g\,(s_Dt_D^{-1})\,g^{-1}$$
이다. $C$에 $g^{-1} \cdot C$를 대응시키는 것은 $G/N$에서 $G/N$으로의 전단사이므로, 유한집합 위의 합의 (3)에 의해 $d(gS, gT) = \prod_{D \in G/N} g(s_Dt_D^{-1})g^{-1}$이다. $N$이 정규이므로 $N$의 각 원소 $y$에 $gyg^{-1}$을 대응시키는 것은 $N$에서 $N$으로의 준동형이고, 그 항목의 (5)의 (i)에 의해 이 곱은 $g\,d(S, T)\,g^{-1}$이다.

(iii) $x \in N$이고 $C = aN$이면 $a^{-1}x^{-1}a \in N$이므로 $x^{-1} \cdot C = a(a^{-1}x^{-1}a)N = aN = C$이다. 따라서 $xS \cap C$의 원소는 $xs_C$이고
$$d(xS, T) = \prod_{C \in G/N} x\,(s_Ct_C^{-1})$$
이다. 그 항목의 (4)의 (i)과 (iii)에 의해 이것은 $x^m\,d(S, T)$이다.

**(3)** (i) [[bezout-identity|베주 항등식]]에 의해 $nu + mv = 1$인 정수 $u$, $v$가 있다. $x \in N$이면 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 $x^n = e$이므로, [[laws-of-exponents|지수법칙]]의 (1)과 (2)에 의해
$$x = (x^n)^u(x^m)^v = (x^m)^v = (x^v)^m$$
이다. $x = (x^m)^v$이므로 $x$는 $x^m$으로 정해지고, 따라서 이 함수는 단사이다. $x = (x^v)^m$이고 $x^v \in N$이므로 이 함수는 전사이다.

(ii) $H = H_S$라 하자. $d(eS, S) = d(S, S) = e$이므로 $e \in H$이다. $g, h \in H$이면 (1)과 (2)의 (ii)에 의해
$$
\begin{aligned}
d(ghS, S) &= d(ghS, gS)\,d(gS, S) \\
&= g\,d(hS, S)\,g^{-1}\,d(gS, S) \\
&= e
\end{aligned}
$$
이므로 $gh \in H$이다. 또 $g \in H$이면
$$
\begin{aligned}
d(g^{-1}S, S) &= g^{-1}\,d(S, gS)\,g \\
&= g^{-1}\,d(gS, S)^{-1}\,g = e
\end{aligned}
$$
이므로 $g^{-1} \in H$이다. 따라서 $H$는 $G$의 [[subgroup|부분군]]이다.

$x \in N \cap H$이면 (2)의 (iii)과 (1)에 의해 $x^m = d(xS, S) = e = e^m$이고, (i)에 의해 $x = e$이다. $g \in G$이면 (i)에 의해 $x^m = d(gS, S)^{-1}$인 $x \in N$이 있고, 대표계 $gS$에 (2)의 (iii)을 쓰면
$$d(xgS, S) = x^m\,d(gS, S) = e$$
이므로 $xg \in H$이다. 따라서 $g = x^{-1}(xg) \in NH$이다. 곧 $N \cap H = \{e\}$이고 $NH = G$이다. $N$의 왼쪽 대표계가 있으므로 여부분군이 있다.

(iii) 여부분군과 내부 반직곱의 (3)에 의해 각 $h \in H$에 $hN$을 대응시키는 함수 $H \to G/N$은 전단사이다. 곧 $N$의 왼쪽 잉여류마다 $H$의 원소가 정확히 하나씩 있으므로 $H$는 왼쪽 대표계이다. $h \in H$이면 $hH = H$이므로 $d(hH, H) = e$이고 $h \in H_H$이다. (ii)에 의해 $H_H$도 여부분군이고, 여부분군과 내부 반직곱의 (4)의 (i)에 의해 $|H| = m = |H_H|$이다. $H \subseteq H_H$이므로 $H = H_H$이다.

**(4)** (3)의 (iii)에 의해 $H$와 $K$는 $N$의 왼쪽 대표계이다. (3)의 (i)에 의해 $x^m = d(H, K)^{-1}$인 $x \in N$이 있다. $T = xH$로 두면 (2)의 (iii)에 의해 $d(T, K) = x^m\,d(H, K) = e$이고, (1)에 의해 $d(K, T) = e$이다. $y \in xHx^{-1}$이라 하고 $y = xhx^{-1}$($h \in H$)로 쓰자. $yT = xhH = xH = T$이므로
$$
\begin{aligned}
d(yK, K) &= d(yK, yT)\,d(yT, K) \\
&= y\,d(K, T)\,y^{-1}\,d(T, K) \\
&= e
\end{aligned}
$$
이다. 곧 $y \in H_K$이고, (3)의 (iii)에 의해 $H_K = K$이다. 따라서 $xHx^{-1} \subseteq K$이고, $|xHx^{-1}| = |H| = m = |K|$이므로 $xHx^{-1} = K$이다.
:::

## 예시와 반례

:::example[$S_3$의 대표계 하나가 정하는 여부분군]
$G = S_3$, $N = A_3$으로 둡니다([[alternating-group|교대군]]의 (7)). $n = 3$, $m = 2$입니다. $S = \{(1\ 2\ 3), (1\ 2)\}$는 짝치환 하나와 홀치환 하나로 되어 있으므로 $N$의 왼쪽 대표계이지만 부분군이 아닙니다. $\sigma = (1\ 3)$으로 옮기면
$$
\begin{gathered}
(1\ 3)(1\ 2\ 3) = (1\ 2), \\
(1\ 3)(1\ 2) = (1\ 2\ 3)
\end{gathered}
$$
이므로 $\sigma S = S$이고 $d(\sigma S, S) = d(S, S)$는 항등치환 $i$입니다. (3)의 (ii)에 의해 $H_S$는 원소가 $2$개인 부분군이고 $i$와 $\sigma$를 품으므로 $H_S = \{i, (1\ 3)\}$입니다.

한편 $\tau = (1\ 2)$이면 $\tau S = \{(2\ 3), i\}$입니다. 짝치환의 잉여류에서 $i(1\ 2\ 3)^{-1} = (1\ 3\ 2)$, 홀치환의 잉여류에서 $(2\ 3)(1\ 2)^{-1} = (1\ 3\ 2)$이므로 $d(\tau S, S) = (1\ 3\ 2)^2 = (1\ 2\ 3)$이고, $\tau \notin H_S$입니다.
:::

:::counterexample[$\gcd(n, m) \ne 1$일 때 $H_S$가 여부분군이 아닌 경우]
$G = \mathbb{Z}_9$, $N = \{[0], [3], [6]\}$으로 두면 $n = m = 3$입니다. 덧셈 표기로 쓰면 $N$의 원소 $x$의 $m$배는 모두 $[0]$이므로 (3)의 (i)이 성립하지 않습니다. 대표계 $S = \{[0], [1], [2]\}$를 $[1]$만큼 옮기면 $\{[1], [2], [3]\}$이고, 잉여류 $N$에서만 대표가 $[0]$에서 $[3]$으로 바뀌므로 차이는 $[3]$입니다. (1)과 (2)를 되풀이해 쓰면 $[k]$만큼 옮긴 차이는 $[3k]$이고, 따라서 $H_S = N$입니다. 이것은 $N$의 여부분군이 아닙니다.
:::

## 확인 질문

:::check[$x \in N$이고 $\gcd(n, m) = 1$일 때 대표계 $xS$가 정하는 $H_{xS}$는 $H_S$와 어떤 관계인가?]
$H_{xS} = xH_Sx^{-1}$입니다. $g \in H_S$이고 $y = xgx^{-1}$이면 $yxS = xgS$이므로 (2)의 (ii)에 의해 $d(yxS, xS) = x\,d(gS, S)\,x^{-1} = e$입니다. 따라서 $xH_Sx^{-1} \subseteq H_{xS}$이고, 두 부분군의 원소의 개수가 $m$으로 같으므로 둘은 같습니다.
:::

:::check[$N = \{e\}$이거나 $N = G$이면 (3)은 무엇을 말하는가?]
$N = \{e\}$이면 왼쪽 대표계는 $G$ 하나뿐이고 차이는 언제나 $e$이므로 $H_G = G$입니다. $N = G$이면 $G$가 아벨군이고 $m = 1$이며 왼쪽 대표계는 원소 하나인 집합 $\{s\}$입니다. $d(g\{s\}, \{s\}) = gss^{-1} = g$이므로 $H_S = \{e\}$입니다. 두 경우 모두 하나뿐인 여부분군이 나옵니다.
:::
