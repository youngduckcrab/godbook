---
title: 위수가 서로소인 확대의 갈라짐
title_en: "Coprime Orders: Vanishing Cohomology and Splitting"
aliases: [서로소인 위수와 코호몰로지, 아벨 핵의 슈어–차센하우스 정리의 코호몰로지 증명, 대표계의 차이와 1-코사이클, cohomological proof of Schur–Zassenhaus]
kind: theorem
field: group-theory
msc: ["20J06", "20D40"]
level: undergrad
summary: 유한군과 그 유한 가군의 원소의 개수가 서로소이면 1차 이상의 코호몰로지가 모두 사라진다. 그래서 확대가 갈라지고, 여부분군은 모두 켤레이다. 앞에서 대표계의 차이로 여부분군을 만든 방법이 교차 준동형과 평균이라는 것도 보인다.
requires: [group, g-module, cohomology-groups-of-a-group, extension-with-abelian-kernel, split-extension, internal-semidirect-product, normal-subgroup, complements-of-an-abelian-normal-subgroup, crossed-homomorphism, corestriction, transfer-homomorphism, factor-set-of-an-extension, group-order-annihilates-cohomology, second-cohomology-classifies-extensions, crossed-homomorphisms-and-complements, low-degree-cocycles, schreier-transversal, sum-over-a-finite-set-in-an-abelian-group, schur-zassenhaus-theorem, semidirect-product-examples, cohomology-of-s3-example]
proof: full
sources:
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 The Schur--Zassenhaus theorem 절, 1-cocycle 의 정의, schur_zassenhaus.tex:249–258, Exercise (xca:1cocycle), schur_zassenhaus.tex:276–284, Lemma (lem:d), schur_zassenhaus.tex:319–351, Exercise (xca:complementos), schur_zassenhaus.tex:359–364, Theorem [Schur--Zassenhaus] (thm:SchurZassenhaus:abeliano), schur_zassenhaus.tex:433–490"
    checked: original
    note: "(2)와 (3)을 군 안의 말로 옮긴 것이 출처의 정리이다. 출처는 θ(g) = d(gT, T) 가 1-cocycle 이고 N 위에서 지표 제곱이라는 것을 보인 다음 그 핵이 여부분군임을 직접 보인다. (4)의 (i)의 계산은 출처의 것과 같고, 곱의 순서만 다르다. 이 항목은 (2)와 (3)을 θ 를 쓰지 않고 H² 와 H¹ 이 사라진다는 것에서 얻는다. (4)의 (v)에서 핵이 여부분군이라는 것도 출처의 증명에 있고, 이 항목은 그 핵을 인자계로 만든 갈라짐의 상으로 적는다. 확인 질문에서 여부분군의 개수를 교차 준동형으로 세는 것은 출처의 연습문제의 전단사이다."
  - ref: vendramin-transfer
    loc: "Exercise, transfer.tex:359–367, Proposition, transfer.tex:369–406"
    checked: original
    note: "중심에 포함되고 지표가 n 인 부분군으로 가는 이행 준동형이 g 를 gⁿ 으로 보낸다는 것이 이 항목의 (4)의 (iii)의 뒤의 등식이다. 이어지는 Proposition 은 지표가 부분군의 위수와 서로소이면 그 핵이 여부분군이라는 것이고, (4)의 (v)에서 핵이 중심에 포함되는 경우에 해당한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---
:::statement
$Q$가 유한 [[group|군]]이고 $A$가 유한집합인 [[g-module|Q-가군]]이며
$$
\gcd(|A|, |Q|) = 1
$$
이라 하자. $Q$와 가운데 군은 곱 표기로, $A$는 덧셈 표기로 쓴다. $H^n$과 $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이고, $Q$-가군 $A$에 의한 확대와 단면, 동치, $A \rtimes Q$는 [[extension-with-abelian-kernel|아벨군을 핵으로 갖는 확대]]의 것이다. 갈라짐은 [[split-extension|군의 짧은 완전열과 갈라짐]], 여부분군은 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 것이다. 다음이 성립한다.

1. (코호몰로지가 없다) $n \ge 1$인 모든 정수 $n$에서 $H^n(Q, A) = \{0\}$이다.
2. (갈라진다: $H^2 = 0$) $Q$의 $Q$-가군 $A$에 의한 확대는 모두 갈라지고, $(A \rtimes Q, \iota_1, p_2)$와 동치이다.
3. (켤레이다: $H^1 = 0$) $(E, j, \pi)$가 $Q$의 $Q$-가군 $A$에 의한 확대이고 $K$, $K'$이 $E$에서 $j(A)$의 여부분군이면, $K' = xKx^{-1}$인 $x \in j(A)$가 있다.

**대표계의 차이와 코사이클.** (4)의 (i)–(iv)에서는 원소의 개수가 서로소라고 가정하지 않는다. $E$가 유한군이고 $N$이 $E$의 [[normal-subgroup|정규부분군]]이고 아벨군이며 $m = [E : N]$이라 하자. $N$도 곱 표기로 쓰고, $g \in E$, $x \in N$에서의 값이 $gxg^{-1}$인 작용으로 $N$을 $E$-가군으로 본다. $S$가 $N$의 왼쪽 대표계이고 $d$가 [[complements-of-an-abelian-normal-subgroup|아벨 정규부분군의 여부분군]]의 두 대표계의 차이일 때, 함수 $\theta_S : E \to N$을
$$
\theta_S(g) = d(gS, S)
$$
로 정한다. 이 $d$는 코경계 사상 $d^n$이 아니다.

4. (차이로 만든 교차 준동형)
   - (i) $\theta_S$는 [[crossed-homomorphism|교차 준동형]]이다. 곧 $\theta_S \in Z^1(E, N)$이고, 모든 $g, h \in E$에서 $\theta_S(gh) = \theta_S(g) \cdot g\,\theta_S(h)\,g^{-1}$이다. $x \in N$이면 $\theta_S(x) = x^m$이다.
   - (ii) $i_N : N \to N$이 항등함수이면 $i_N \in Z^1(N, N)$이고, $H^1(E, N)$에서
     $$
     [\theta_S] = \operatorname{cor}_N^E[i_N]
     $$
     이다. $\operatorname{cor}_N^E$는 [[corestriction|여제한 사상]]이다. 따라서 류 $[\theta_S]$는 $S$에 상관없다.
   - (iii) $N$이 $E$의 중심에 포함되면 $\theta_S$는 [[transfer-homomorphism|이행 준동형]] $V_N^E$와 같고, 모든 $g \in E$에서 $\theta_S(g) = g^m$이다.
   - (iv) $Q$가 유한군, $A$가 유한집합인 $Q$-가군이고 $(E, j, \pi)$가 $Q$의 $Q$-가군 $A$에 의한 확대이며 $N = j(A)$라 하자. $s$가 단면이고 $f_s$가 그 [[factor-set-of-an-extension|인자계]]이며 $S = s(Q)$이면, $S$는 $N$의 왼쪽 대표계이다. $x \in Q$에 대하여 $h(x) = \sum_{y \in Q} f_s(x, y)$로 두면 모든 $a \in A$, $x \in Q$에서
     $$
     \begin{aligned}
     &\theta_S\bigl(j(a)s(x)\bigr) \\
     &\quad = j\bigl(|Q| \cdot a + h(x)\bigr)
     \end{aligned}
     $$
     이다.
   - (v) (iv)에서 $\gcd(|A|, |Q|) = 1$이면, $x \in Q$마다 $|Q| \cdot c(x) = -h(x)$인 $c(x) \in A$가 정확히 하나 있다. $s'(x) = j(c(x))s(x)$로 정한 $s' : Q \to E$는 갈라짐이고
     $$
     \begin{aligned}
     &\{g \in E : \theta_S(g) = e\} \\
     &\quad = s'(Q)
     \end{aligned}
     $$
     이다. 이것은 $j(A)$의 여부분군이다.
:::

:::english
Let $Q$ be a finite group and $A$ a finite $Q$-module with
$$
\gcd(|A|, |Q|) = 1.
$$
We write $Q$ and the middle groups multiplicatively and $A$ additively. $H^n$ and $[f]$ are those of the entry on cohomology groups; extensions by the $Q$-module $A$, sections, equivalence and $A \rtimes Q$ are those of the entry on extensions with abelian kernel. Splittings are those of the entry on short exact sequences of groups, and complements those of the entry on internal semidirect products. The following hold.

1. (No cohomology) $H^n(Q, A) = \{0\}$ for every integer $n \ge 1$.
2. (Splitting: $H^2 = 0$) Every extension of $Q$ by the $Q$-module $A$ splits and is equivalent to $(A \rtimes Q, \iota_1, p_2)$.
3. (Conjugacy: $H^1 = 0$) If $(E, j, \pi)$ is an extension of $Q$ by the $Q$-module $A$ and $K$, $K'$ are complements of $j(A)$ in $E$, then $K' = xKx^{-1}$ for some $x \in j(A)$.

**Differences of transversals and cocycles.** In (i)–(iv) of (4) the numbers of elements are not assumed coprime. Let $E$ be a finite group, $N$ an abelian normal subgroup of $E$ and $m = [E : N]$. We write $N$ multiplicatively as well and regard it as an $E$-module by the action whose value at $g \in E$, $x \in N$ is $gxg^{-1}$. For a left transversal $S$ of $N$, with $d$ the difference of two transversals from the entry on complements of an abelian normal subgroup, define $\theta_S : E \to N$ by
$$
\theta_S(g) = d(gS, S).
$$
This $d$ is not the coboundary map $d^n$.

4. (The crossed homomorphism made from differences)
   - (i) $\theta_S$ is a crossed homomorphism. That is, $\theta_S \in Z^1(E, N)$, and $\theta_S(gh) = \theta_S(g) \cdot g\,\theta_S(h)\,g^{-1}$ for all $g, h \in E$. If $x \in N$, then $\theta_S(x) = x^m$.
   - (ii) If $i_N : N \to N$ is the identity function, then $i_N \in Z^1(N, N)$, and in $H^1(E, N)$
     $$
     [\theta_S] = \operatorname{cor}_N^E[i_N].
     $$
     Here $\operatorname{cor}_N^E$ is the corestriction map. Hence the class $[\theta_S]$ does not depend on $S$.
   - (iii) If $N$ is contained in the center of $E$, then $\theta_S$ equals the transfer homomorphism $V_N^E$, and $\theta_S(g) = g^m$ for all $g \in E$.
   - (iv) Let $Q$ be a finite group, $A$ a finite $Q$-module, $(E, j, \pi)$ an extension of $Q$ by the $Q$-module $A$, and $N = j(A)$. If $s$ is a section with factor set $f_s$ and $S = s(Q)$, then $S$ is a left transversal of $N$. Put $h(x) = \sum_{y \in Q} f_s(x, y)$ for $x \in Q$. Then
     $$
     \begin{aligned}
     &\theta_S\bigl(j(a)s(x)\bigr) \\
     &\quad = j\bigl(|Q| \cdot a + h(x)\bigr)
     \end{aligned}
     $$
     for all $a \in A$, $x \in Q$.
   - (v) If $\gcd(|A|, |Q|) = 1$ in (iv), then for each $x \in Q$ there is exactly one $c(x) \in A$ with $|Q| \cdot c(x) = -h(x)$. The function $s' : Q \to E$ given by $s'(x) = j(c(x))s(x)$ is a splitting, and
     $$
     \begin{aligned}
     &\{g \in E : \theta_S(g) = e\} \\
     &\quad = s'(Q).
     \end{aligned}
     $$
     This is a complement of $j(A)$.
:::

## 직관

확대가 갈라지지 않는 것은 대표를 아무리 잘 골라도 곱이 어긋나기 때문입니다. 대표 $s(x)$를 아무렇게나 고르면 $s(x)s(y)$와 $s(xy)$는 $A$의 원소 $f_s(x, y)$만큼 다릅니다. 이 어긋남을 $y$에 대해 모두 더한 것이 $h(x)$입니다. $h$의 코경계는 어긋남의 $|Q|$배입니다. 그래서 $|Q|$로 나누는 일이 $A$에서 언제나 꼭 한 가지로 되면, $h$를 $|Q|$로 나눈 것만큼 대표를 고쳐 어긋남을 없앨 수 있습니다.

눈금이 조금씩 틀린 저울로 여러 번 재고 오차를 더한 다음 잰 횟수로 나누어 영점을 맞추는 것과 비슷합니다. 오차가 어긋남 $f_s(x, y)$에, 잰 횟수가 $|Q|$에 해당합니다. 보통의 저울에서는 언제나 나눌 수 있지만 $A$가 유한군이면 그렇지 않을 수 있습니다. $|A|$와 $|Q|$가 서로소라는 가정이 $A$에서 $|Q|$로 언제나 꼭 한 가지로 나눌 수 있게 해 줍니다.

(2)와 (3)은 같은 까닭의 두 얼굴입니다. $2$차 코호몰로지가 없어서 여부분군이 있고, $1$차 코호몰로지가 없어서 여부분군이 모두 켤레입니다. (4)는 앞 강의에서 대표계의 차이로 여부분군을 만든 방법을 코호몰로지의 말로 읽은 것입니다. 거기서 쓴 함수는 교차 준동형이고, 그 값을 식으로 적으면 위의 $h$가 나타납니다.

## 증명

:::idea
$|Q|$배는 유한군 $Q$의 코호몰로지를 없애고, $A$에서는 전단사이다. 그래서 $1$차 이상의 코호몰로지가 모두 사라진다. (4)에서는 $gS$와 $S$의 대표를 잉여류마다 나란히 적는다.
:::

:::hint
(3)에서는 $K$를 $j(A)$에 켤레로 작용시키고, $K$의 원소의 개수가 몇인지 본다.
:::

:::hint
(4)의 (ii)와 (iv)에서는 $t \in S$일 때 $gt$와 같은 잉여류에 있는 $S$의 원소가 무엇인지 적는다. (iv)이면 $t = s(y)$이고 $g = j(a)s(x)$이다.
:::

:::proof
**(1)** [[group-order-annihilates-cohomology|유한군의 위수는 코호몰로지를 없앤다]]의 (3)의 (i)이다.

**(2)** $(E, j, \pi)$가 $Q$의 $Q$-가군 $A$에 의한 확대라 하자. $Q$가 유한군이므로 아벨군을 핵으로 갖는 확대의 (4)의 (i)에 의해 이 확대는 단면을 갖고, 그 류 $[E] \in H^2(Q, A)$가 있다. (1)에 의해 $[E] = 0$이므로 [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (3)에 의해 이 확대는 갈라지고 $(A \rtimes Q, \iota_1, p_2)$와 동치이다.

**(3)** 군의 짧은 완전열과 갈라짐의 (1)에 의해 $E$는 유한군이고 $E/j(A) \cong Q$이다. 여부분군과 내부 반직곱의 (3)에 의해 $K \cong E/j(A)$이므로 $|K| = |Q|$이다. $j$가 단사이므로 $|j(A)| = |A|$이다. [[crossed-homomorphisms-and-complements|교차 준동형과 여부분군]]의 (4)와 같이 $j(A)$를 곱 표기 그대로 켤레 작용으로 $K$-가군으로 보자. $\gcd(|j(A)|, |K|) = 1$이므로 (1)을 $K$와 $j(A)$에 써서 $H^1(K, j(A))$의 원소가 하나뿐임을 얻는다.

같은 항목의 (4)에 의해 $K' = \{f(k)k : k \in K\}$인 $f \in Z^1(K, j(A))$가 있고, $K$에는 값이 모두 $e$인 교차 준동형이 대응한다. 두 교차 준동형의 류가 같으므로 $K' = gKg^{-1}$인 $g \in E$가 있다. $K$가 여부분군이므로 $g = xk$인 $x \in j(A)$와 $k \in K$가 있고, 여부분군과 내부 반직곱의 (6)에 의해 $gKg^{-1} = xKx^{-1}$이다.

**(4)** $E$가 유한군이므로 $m$은 유한하다. $N$이 $E$-가군이라는 것은 [[g-module|G-가군]]의 (8)의 (i)의 $E/N$-가군을 표준 준동형 $E \to E/N$을 따라 당긴 것이기 때문이다. 아벨 정규부분군의 여부분군의 번호를 '차이의 (1)'처럼 부르자.

*(i).* $g, h \in E$이면 차이의 (1)과 (2)의 (ii)에 의해
$$
\begin{aligned}
\theta_S(gh) &= d(ghS, S) \\
&= d(ghS, gS)\,d(gS, S) \\
&= g\,d(hS, S)\,g^{-1} \cdot d(gS, S) \\
&= g\,\theta_S(h)\,g^{-1} \cdot \theta_S(g)
\end{aligned}
$$
이다. $N$이 아벨군이므로 이것은 $\theta_S(g) \cdot g\,\theta_S(h)\,g^{-1}$이고, [[low-degree-cocycles|낮은 차수의 코사이클]]의 (5)에 의해 $\theta_S \in Z^1(E, N)$이다. $x \in N$이면 차이의 (2)의 (iii)과 (1)에 의해 $\theta_S(x) = x^m\,d(S, S) = x^m$이다.

*(ii).* $N$이 아벨군이므로 $N$은 자신에게 자명하게 작용하고, 낮은 차수의 코사이클의 (4)에 의해 준동형 $i_N$은 $Z^1(N, N)$의 원소이다. $g \in E$, $t \in S$에 대하여 $gtN \cap S$의 하나뿐인 원소를 $t_g$로 쓰자. 여제한 사상의 (3)의 (ii)를 $f = i_N$, $T = S$에 쓰고 곱 표기로 읽으면, $\operatorname{cor}_N^E[i_N]$은 $g$에서의 값이
$$
\prod_{t \in S} t_g\,(t_g^{-1}gt)\,t_g^{-1} = \prod_{t \in S} gt\,t_g^{-1}
$$
인 교차 준동형의 류이다. 한편 [[schreier-transversal|슈라이어 대표계]]의 (1)의 (iv)에 의해 $t$를 $tN$으로 보내는 함수는 $S$에서 $E/N$으로의 전단사이고, $g$를 곱하는 것은 $E/N$에서 $E/N$으로의 전단사이므로, $t$를 $gtN$으로 보내는 함수 $S \to E/N$은 전단사이다. 잉여류 $gtN$에 있는 $gS$의 원소는 $gt$이고 $S$의 원소는 $t_g$이다. 따라서 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)에 의해
$$
\theta_S(g) = d(gS, S) = \prod_{t \in S} gt\,t_g^{-1}
$$
이다. 두 교차 준동형이 같으므로 류도 같다. 오른쪽 $\operatorname{cor}_N^E[i_N]$에는 $S$가 나오지 않으므로 $[\theta_S]$는 $S$에 상관없다.

*(iii).* $t_g^{-1}gt \in N$이고 $N$이 중심에 포함되므로 $gt\,t_g^{-1} = t_g(t_g^{-1}gt)t_g^{-1} = t_g^{-1}gt$이다. 따라서 (ii)의 식은 이행 준동형의 정의의 식과 같다. $N$이 아벨군이므로 $V_N^E$는 $N$의 값을 갖는 것으로 본다. $\theta_S(g) = g^m$은 이행 준동형의 (3)이다.

*(iv).* $\operatorname{Ker} \pi = N$이므로 $u, v \in E$에 대하여 $uN = vN$인 것은 정확히 $\pi(u) = \pi(v)$일 때이다. $\pi(s(x)) = x$이므로 잉여류 $uN$에 있는 $S$의 원소는 $s(\pi(u))$ 하나뿐이고, $S$는 $N$의 왼쪽 대표계이다.

$g = j(a)s(x)$라 하자. $y \in Q$이면 인자계의 정의에 의해
$$
\begin{aligned}
g\,s(y) &= j(a)\,j(f_s(x, y))\,s(xy) \\
&= j\bigl(a + f_s(x, y)\bigr)\,s(xy)
\end{aligned}
$$
이다. 곧 $g\,s(y)$와 같은 잉여류에 있는 $S$의 원소는 $s(xy)$이고, 이 잉여류가 주는 인수는 $j(a + f_s(x, y))$이다. $y$를 $s(y)$로 보내는 함수는 $Q$에서 $S$로의 전단사이므로 (ii)의 식에 의해
$$
\begin{aligned}
\theta_S(g) &= \prod_{y \in Q} j\bigl(a + f_s(x, y)\bigr) \\
&= j\Bigl(\sum_{y \in Q} \bigl(a + f_s(x, y)\bigr)\Bigr) \\
&= j\bigl(|Q| \cdot a + h(x)\bigr)
\end{aligned}
$$
이다. 둘째 등식은 아벨군 값의 유한집합 위의 합의 (5)의 (i), 셋째 등식은 같은 항목의 (4)의 (i)과 (iii)이다.

*(v).* $[E : N] = |Q|$이고 $|N| = |A|$이므로 차이의 (3)의 (i)에 의해 $|Q|$제곱은 $N$에서 전단사이다. $j$로 옮기면 $|Q|$배는 $A$에서 전단사이므로 $c(x)$가 정확히 하나 있다.

$s'$이 갈라짐임을 보이자. 유한군의 위수는 코호몰로지를 없앤다의 (1)을 $n = 2$에 쓰면 $d^1h = |Q| \cdot f_s$이다. $d^1$은 준동형이므로
$$
\begin{aligned}
|Q| \cdot (d^1c) &= d^1(|Q| \cdot c) \\
&= -d^1h = -|Q| \cdot f_s
\end{aligned}
$$
이고, $|Q|$배가 $A$에서 단사이므로 $d^1c = -f_s$이다. 확대의 인자계의 (3)에 의해 $s'$은 단면이고 그 인자계는 $f_s + d^1c = 0$이다. 같은 항목의 (5)의 (i)에 의해 $s'$은 갈라짐이다.

아벨군을 핵으로 갖는 확대의 (4)의 (ii)에 의해 $E$의 각 원소는 $j(a)s(x)$ 꼴로 정확히 한 가지로 쓰인다. (iv)와 $j$의 단사성에 의해 $\theta_S(j(a)s(x)) = e$인 것은 정확히 $|Q| \cdot a = -h(x)$일 때, 곧 $a = c(x)$일 때이다. 그런 원소 전체의 집합은 $\{j(c(x))s(x) : x \in Q\} = s'(Q)$이다. 군의 짧은 완전열과 갈라짐의 (2)에 의해 이것은 $j(A)$의 여부분군이다.
:::

:::remark[슈어–차센하우스 정리와의 관계]
(2)와 (3)의 결론은 새로운 것이 아닙니다. 유한군 $E$의 아벨 정규부분군 $N$이 $\gcd(|N|, [E : N]) = 1$을 만족하면 여부분군이 있고 모두 켤레라는 것은 [[complements-of-an-abelian-normal-subgroup|아벨 정규부분군의 여부분군]]의 (3)과 (4)이고, 짧은 완전열이 갈라진다는 것은 [[schur-zassenhaus-theorem|슈어–차센하우스 정리]]의 (3)에서 핵이 아벨군인 경우입니다. 새로운 것은 까닭입니다. 여부분군이 있는 것과 여부분군끼리 켤레인 것이 각각 $H^2$와 $H^1$이 없다는 것이고, 둘 다 $|Q|$배가 코호몰로지를 없앤다는 한 가지 사실에서 나옵니다.

(4)의 (v)의 집합은 그 항목의 (3)의 (ii)에 나온 부분군 $H_S$입니다. 핵이 아벨군이 아니면 위의 $H^2$를 쓸 수 없습니다. 그때도 갈라진다는 것은 슈어–차센하우스 정리의 (1)과 (3)입니다. 그 증명은 핵의 실로우 부분군과 그 중심을 써서 핵이 아벨군인 경우로 내려갑니다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_6$에서 대표를 고쳐 여부분군 얻기]
$Q = \{e, \sigma\}$가 원소가 둘인 군이고 $A = \mathbb{Z}_3$이 자명한 $Q$-가군이라 합시다. $E = \mathbb{Z}_6$, $j([a]) = [2a]$로 두고, $\pi$는 짝수의 류를 $e$로, 홀수의 류를 $\sigma$로 보낸다고 합시다. $E$도 여기서는 덧셈 표기로 씁니다.

단면 $s(e) = [0]$, $s(\sigma) = [1]$은 준동형이 아닙니다. $[1] + [1] = [2] = j([1])$이므로 $f_s(\sigma, \sigma) = [1]$이고 나머지 값은 $[0]$입니다. 따라서 $h(e) = [0]$, $h(\sigma) = [0] + [1] = [1]$입니다. $2 \cdot c(\sigma) = -[1] = [2]$에서 $c(\sigma) = [1]$이므로 $s'(\sigma) = [2] + [1] = [3]$입니다. 실제로 $s'(Q) = \{[0], [3]\}$은 $j(A) = \{[0], [2], [4]\}$의 여부분군입니다.
:::

:::example[작용만으로 정해지는 원소가 21개인 군]
$|Q| = 3$이고 $|A| = 7$이면 $\gcd(7, 3) = 1$입니다. (2)에 의해 $Q$의 $A$에 의한 확대는 $Q$가 $A$에 어떻게 작용하는지만으로 동치까지 정해집니다. $Q$를 덧셈 표기로 써서 $A = \mathbb{Z}_7$이고 $Q = \mathbb{Z}_3$이면 작용은 [[semidirect-product-examples|반직곱의 예]]의 (1)의 (ii)에 의해 $r^3 \equiv 1 \pmod 7$인 $r$로 정해지고, $r$은 법 $7$로 $1$, $2$, $4$의 세 가지입니다. $r = 1$이면 가운데 군은 직곱 $\mathbb{Z}_7 \times \mathbb{Z}_3$과 동형이고, $r = 2$나 $r = 4$이면 아벨군이 아닙니다(같은 항목의 (1)의 (i)).
:::

:::counterexample[갈라지지만 여부분군이 켤레가 아닌 확대]
서로소라는 가정이 없으면 (2)의 결론이 성립하면서 (3)의 결론이 성립하지 않을 수 있습니다. $E = \mathbb{Z}_2 \times \mathbb{Z}_2$, $N = \mathbb{Z}_2 \times \{[0]\}$으로 두면 $\{[0]\} \times \mathbb{Z}_2$와 $\{([0], [0]), ([1], [1])\}$은 둘 다 $N$의 여부분군입니다. $E$가 아벨군이므로 서로 다른 두 부분군은 켤레가 아닙니다. 작용이 자명하므로 $H^1(\mathbb{Z}_2, \mathbb{Z}_2)$는 준동형 $\mathbb{Z}_2 \to \mathbb{Z}_2$의 군이고 원소가 $2$개입니다.
:::

:::counterexample[서로소가 아닌데 1차와 2차 코호몰로지가 없는 경우]
(1)의 역은 성립하지 않습니다. $\mathbb{Z}_3$을 자명한 $S_3$-가군으로 보면 $\gcd(3, 6) = 3$이지만 [[cohomology-of-s3-example|S₃의 낮은 차수의 코호몰로지]]의 (2)의 (ii)에 의해 $H^1(S_3, \mathbb{Z}_3) = \{0\}$이고 $H^2(S_3, \mathbb{Z}_3) = \{0\}$입니다. 따라서 $S_3$의 자명한 가군 $\mathbb{Z}_3$에 의한 확대도 모두 갈라집니다. (1)의 까닭은 여기서 통하지 않습니다. $\mathbb{Z}_3$에서 $6$배는 모든 원소를 $[0]$으로 보내므로 전단사가 아닙니다.
:::

## 확인 질문

:::check[$Q = \{e, \sigma, \sigma^2\}$가 $\mathbb{Z}_7$에 $\sigma[a] = [2a]$로 작용할 때 $\mathbb{Z}_7 \rtimes Q$에서 $\mathbb{Z}_7 \times \{e\}$의 여부분군은 몇 개인가?]
$7$개입니다. 교차 준동형과 여부분군의 (1)에 의해 여부분군은 $Z^1(Q, \mathbb{Z}_7)$의 원소와 하나씩 짝을 이룹니다. 위 정리의 (1)에 의해 $H^1(Q, \mathbb{Z}_7) = \{0\}$이므로 $Z^1(Q, \mathbb{Z}_7) = B^1(Q, \mathbb{Z}_7)$이고, [[crossed-homomorphism|교차 준동형]]의 (4)에 의해 그 원소의 개수는 $\mathbb{Z}_7$을 불변원의 군으로 나눈 몫군의 원소의 개수입니다. $[2a] = [a]$이면 $[a] = [0]$이므로 불변원은 $[0]$뿐입니다. (3)이 말하는 대로 이 $7$개는 모두 켤레입니다.
:::

:::check[(1)에서 $n = 0$을 빼야 하는 까닭은?]
$H^0(Q, A) \cong A^Q$이고 이것은 $\{0\}$이 아닐 수 있습니다. $Q$가 자명하게 작용하면 $A^Q = A$이므로 $|A| \ge 2$이면 $H^0(Q, A) \ne \{0\}$입니다.
:::
