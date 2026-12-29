---
title: 유한체로 만드는 커크먼 삼중계
title_en: Kirkman Triple Systems from Finite Fields
aliases: [커크먼의 여학생 문제, 여학생 문제, "Kirkman's schoolgirl problem", "KTS(2q + 1)의 구성", Kirkman triple systems from finite fields]
kind: theorem
field: combinatorics
msc: ["05B07", "05B10", "11T30"]
level: undergrad
summary: 원소의 개수 q를 6으로 나눈 나머지가 1인 유한체에서 점이 2q + 1개인 커크먼 삼중계를 만든다. 하루치 묶음 하나를 정하고 체의 원소를 더해 나머지 날을 얻는다. q = 7이면 여학생 열다섯 명의 산책 문제의 답이다.
requires: [set, set-operations, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, double-counting, partition, prime-number, even-and-odd, divisibility, division-theorem, congruence-modulo-n, integers-modulo-n, prime-power-divisors, group, power-in-a-group, order-of-an-element, cyclic-subgroup, ring, ring-basic-properties, field, integral-domain, finite-products-in-a-commutative-ring, order-of-a-finite-field, finite-multiplicative-subgroup-is-cyclic, existence-and-uniqueness-of-finite-fields, block-design, steiner-triple-system, kirkman-triple-system]
proof: full
sources:
  - ref: dukes-lamken-kirkman-subdesigns
    loc: "2.1절의 Lemma 2.4 와 그 앞 문단, p.4. 여학생 문제와 Theorem 1.1 은 1절, p.1–2"
    checked: original
    note: "Lemma 2.4 는 q 가 6으로 나눈 나머지가 1인 소수의 거듭제곱일 때 KTS(2q + 1) 로서 점이 q 개인 슈타이너 삼중계를 품은 것이 있다는 진술이고, 출처는 증명 대신 Ray-Chaudhuri 와 Wilson 의 유한체 구성을 가리킨다. 하루치 묶음의 블록과 (1), (2)의 증명은 이 항목에서 적었고, 여섯제곱하여 1이 되는 원소의 등식으로 모든 차가 나오는 것을 확인했다. (3)의 배열은 이 구성에 q = 7 을 넣은 것이다. 출처의 p.2 는 커크먼의 답을 따로 싣는다. 그 답도 '이레 동안의 산책'처럼 점 일곱 개의 슈타이너 삼중계를 품는다. p.2 의 Theorem 1.1 은 u 를 6으로 나눈 나머지가 1이면 언제나 STS(u) 를 품은 KTS(2u + 1) 이 있다는 것이고, (4)는 u 가 소수의 거듭제곱인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 원소가 $q$개인 [[order-of-a-finite-field|유한체]]이고 $q \equiv 1 \pmod 6$이라 하자. $q \ge 2$이므로 $q = 6m + 1$인 자연수 $m$이 있다. [[finite-multiplicative-subgroup-is-cyclic|유한체의 곱셈군]]에 관한 정리의 (4)에 의해 $F^{\times} = \langle \theta \rangle$인 $\theta$가 있고 그 위수는 $6m$이다. 이런 $\theta$를 하나 잡고
$$
\omega = \theta^m, \qquad c = (1 + 1)^{-1}(1 + \omega)
$$
로 둔다. 아래 (1)에 의해 $1 + 1 \ne 0$이므로 $c$가 정해진다.

$\infty$를 $F \times \{1, 2\}$의 원소가 아닌 대상이라 하고 $X = (F \times \{1, 2\}) \cup \{\infty\}$라 하자. $x \in F$에 대하여 $(x, 1)$을 $x_1$, $(x, 2)$를 $x_2$로 쓴다.
$$
\begin{aligned}
S &= \{\theta^i : 0 \le i < m\}, \\
E &= \{\omega^{2j}s : s \in S,\ j \in \{0, 1, 2\}\}
\end{aligned}
$$
로 두고, 다음 부분집합 전체의 집합을 $\mathcal{P}_0$이라 하자.

- $\{\infty, 0_1, 0_2\}$
- $e \in E$마다 $\{e_1,\ (\omega e)_1,\ (ce)_2\}$
- $s \in S$마다 $\{(c\omega s)_2,\ (c\omega^3 s)_2,\ (c\omega^5 s)_2\}$

$a \in F$마다 $\tau_a : X \to X$를 $\tau_a(x_1) = (x + a)_1$, $\tau_a(x_2) = (x + a)_2$, $\tau_a(\infty) = \infty$로 정하고 $\mathcal{P}_a = \{\tau_a(L) : L \in \mathcal{P}_0\}$이라 하자. $a = 0$이면 처음의 $\mathcal{P}_0$이다. $S$, $E$, $c$, $\omega$, $\tau_a$는 이 항목에서 쓰는 기호이다.

다음이 성립한다. $\operatorname{STS}$와 $\operatorname{KTS}$는 [[steiner-triple-system|슈타이너 삼중계]]와 [[kirkman-triple-system|커크먼 삼중계]]의 것이다.

1. (체에서의 계산)
   - (i) $1 + 1 \ne 0$이고 $c \ne 0$이다. $\omega^3 = -1$이고 $\omega - 1 = \omega^2$이다.
   - (ii) $|E| = 3m$이고, $E$와 $\{\omega e : e \in E\}$는 서로소이며 합집합이 $F^{\times}$이다. $\{\omega^2 e : e \in E\} = E$이고 $\{-e : e \in E\} = \{\omega e : e \in E\}$이다.
2. (구성) $a \in F$마다 $\mathcal{P}_a$는 $X$의 평행류이다. $\mathcal{L}$을 모든 $\mathcal{P}_a$의 합집합이라 하면 $(X, \mathcal{L})$은 $\operatorname{KTS}(2q + 1)$이고 $\{\mathcal{P}_a : a \in F\}$는 평행류로의 분해이다. 또 $F \times \{2\}$에 포함되는 $\mathcal{L}$의 블록 전체를 $\mathcal{L}_2$라 하면 $(F \times \{2\}, \mathcal{L}_2)$는 $\operatorname{STS}(q)$이다.
3. (여학생 문제) $F = \mathbb{Z}_7$이고 $\theta = [3]$이면 $m = 1$, $\omega = [3]$, $c = [2]$이다. $[a]_1$, $[a]_2$를 $a_1$, $a_2$로 적으면 $\mathcal{P}_0$은 다음 다섯 블록이고, $\mathcal{P}_0, \dots, \mathcal{P}_6$은 $\operatorname{KTS}(15)$의 평행류로의 분해이다.
   $$
   \begin{aligned}
   &\{\infty, 0_1, 0_2\}, \\
   &\{1_1, 3_1, 2_2\},\ \{2_1, 6_1, 4_2\}, \\
   &\{4_1, 5_1, 1_2\}, \\
   &\{6_2, 5_2, 3_2\}
   \end{aligned}
   $$
4. (위수) $p$가 [[prime-number|소수]]이고 $r$이 자연수이며 $p^r \equiv 1 \pmod 6$이면 $\operatorname{KTS}(2p^r + 1)$이 있다.
:::

:::english
Let $F$ be a finite field with $q$ elements, where $q \equiv 1 \pmod 6$. Since $q \ge 2$, there is a natural number $m$ with $q = 6m + 1$. By part (4) of the theorem on multiplicative groups of finite fields, there is a $\theta$ with $F^{\times} = \langle \theta \rangle$, and its order is $6m$. Fix such a $\theta$ and put
$$
\omega = \theta^m, \qquad c = (1 + 1)^{-1}(1 + \omega).
$$
By (1) below, $1 + 1 \ne 0$, so $c$ is defined.

Let $\infty$ be an object that is not an element of $F \times \{1, 2\}$, and let $X = (F \times \{1, 2\}) \cup \{\infty\}$. For $x \in F$ write $x_1$ for $(x, 1)$ and $x_2$ for $(x, 2)$. Put
$$
\begin{aligned}
S &= \{\theta^i : 0 \le i < m\}, \\
E &= \{\omega^{2j}s : s \in S,\ j \in \{0, 1, 2\}\},
\end{aligned}
$$
and let $\mathcal{P}_0$ be the set of all the following subsets.

- $\{\infty, 0_1, 0_2\}$
- $\{e_1,\ (\omega e)_1,\ (ce)_2\}$ for each $e \in E$
- $\{(c\omega s)_2,\ (c\omega^3 s)_2,\ (c\omega^5 s)_2\}$ for each $s \in S$

For each $a \in F$ define $\tau_a : X \to X$ by $\tau_a(x_1) = (x + a)_1$, $\tau_a(x_2) = (x + a)_2$, $\tau_a(\infty) = \infty$, and let $\mathcal{P}_a = \{\tau_a(L) : L \in \mathcal{P}_0\}$. For $a = 0$ this is the original $\mathcal{P}_0$. The symbols $S$, $E$, $c$, $\omega$, $\tau_a$ are used in this item.

The following hold. $\operatorname{STS}$ and $\operatorname{KTS}$ are those of the items on Steiner and Kirkman triple systems.

1. (Computations in the field)
   - (i) $1 + 1 \ne 0$ and $c \ne 0$. We have $\omega^3 = -1$ and $\omega - 1 = \omega^2$.
   - (ii) $|E| = 3m$, and $E$ and $\{\omega e : e \in E\}$ are disjoint with union $F^{\times}$. We have $\{\omega^2 e : e \in E\} = E$ and $\{-e : e \in E\} = \{\omega e : e \in E\}$.
2. (Construction) For each $a \in F$, $\mathcal{P}_a$ is a parallel class of $X$. If $\mathcal{L}$ is the union of all $\mathcal{P}_a$, then $(X, \mathcal{L})$ is a $\operatorname{KTS}(2q + 1)$ and $\{\mathcal{P}_a : a \in F\}$ is a resolution into parallel classes. Moreover, if $\mathcal{L}_2$ is the set of all blocks of $\mathcal{L}$ contained in $F \times \{2\}$, then $(F \times \{2\}, \mathcal{L}_2)$ is an $\operatorname{STS}(q)$.
3. (The schoolgirl problem) If $F = \mathbb{Z}_7$ and $\theta = [3]$, then $m = 1$, $\omega = [3]$ and $c = [2]$. Writing $a_1$, $a_2$ for $[a]_1$, $[a]_2$, the class $\mathcal{P}_0$ consists of the following five blocks, and $\mathcal{P}_0, \dots, \mathcal{P}_6$ form a resolution of a $\operatorname{KTS}(15)$ into parallel classes.
   $$
   \begin{aligned}
   &\{\infty, 0_1, 0_2\}, \\
   &\{1_1, 3_1, 2_2\},\ \{2_1, 6_1, 4_2\}, \\
   &\{4_1, 5_1, 1_2\}, \\
   &\{6_2, 5_2, 3_2\}
   \end{aligned}
   $$
4. (Orders) If $p$ is a prime, $r$ is a natural number and $p^r \equiv 1 \pmod 6$, then a $\operatorname{KTS}(2p^r + 1)$ exists.
:::

## 직관

여학생 열다섯 명 가운데 한 명을 반장이라 하고, 나머지 열네 명을 일곱 명씩 두 반으로 나눕니다. 반마다 번호를 $0$부터 $6$까지 붙입니다. 첫날의 줄을 정했으면 둘째 날에는 반장만 그대로 두고 모두의 번호에 $1$을 더한 줄을 씁니다. 셋째 날에는 $2$를 더합니다. 번호는 $7$로 나눈 나머지로 셉니다. 이렇게 하면 첫날 하루만 잘 정하면 이레가 모두 정해집니다.

어떤 두 사람이 언젠가 같은 줄에 서는지는 번호의 차가 말해 줍니다. 날마다 같은 수를 더하므로 같은 줄에 선 두 사람의 번호의 차는 변하지 않습니다. 그러니 첫날의 줄들에서, 첫째 반끼리의 차, 둘째 반끼리의 차, 두 반 사이의 차가 저마다 빠짐없이 나오면 됩니다.

$\omega$와 $c$는 차가 빠짐없이 나오도록 고른 수입니다. $\omega$는 여섯 번 곱해야 처음으로 $1$이 되는 수이고, 시계의 숫자판을 여섯 칸으로 나눈 것처럼 $1, \omega, \dots, \omega^5$가 $F^{\times}$를 여섯 조각으로 나눕니다. $c$는 $1$과 $\omega$의 가운데입니다. $\{e_1, (\omega e)_1, (ce)_2\}$에서 둘째 반 학생의 번호는 첫째 반 두 학생의 번호의 한가운데에 있고, 그래서 두 사람까지의 차가 크기는 같고 부호만 반대입니다. $E$를 부호를 바꾼 것과 합치면 $F^{\times}$ 전체가 되므로 두 반 사이의 $0$이 아닌 차가 모두 나옵니다. 차가 $0$인 두 사람은 반장과 한 줄에 섭니다.

## 증명

:::idea
$\omega^3 = -1$에서 $\omega - 1 = \omega^2$을 얻는다. $E$에 $\omega^2$을 곱하면 $E$이고 $-1$을 곱하면 나머지 절반이라는 것으로, 하루치 묶음의 두 점의 차가 모두 나오는 것을 본다. 그다음 커크먼 삼중계의 판정을 쓴다.
:::

:::hint
$\omega^3 + 1 = (\omega + 1)(\omega^2 - \omega + 1)$입니다. $\omega \ne -1$인 까닭은 무엇입니까?
:::

:::hint
점 $x_1$과 $y_1$을 담은 블록을 찾으려면, $y - x$나 $x - y$를 $\omega e - e = \omega^2 e$ 꼴로 쓰면 됩니다.
:::

:::hint
$u = c\omega s$라 하면 둘째 반만으로 된 블록의 세 번호는 $u$, $\omega^2 u$, $\omega^4 u$입니다. 이웃한 둘의 차를 $(\omega^2 - 1)u$로 나타내 보십시오.
:::

:::proof
$\theta$의 위수가 $6m$이므로 [[order-of-an-element|원소의 위수]]의 (3)에 의해 $F^{\times}$의 원소는 $0 \le i < 6m$인 $i$로 $\theta^i$로 한 번씩 쓰이고, $\omega^k = \theta^{km}$이 $1$인 것은 정확히 $6 \mid k$일 때이다. $A \subseteq F$이고 $u \in F$이면 $uA = \{ua : a \in A\}$로 쓴다.

**(1)의 (i).** $(\omega^3)^2 = \omega^6 = 1$이므로 $(\omega^3 - 1)(\omega^3 + 1) = 0$이고, $\omega^3 \ne 1$이며 체는 [[integral-domain|정역]]이므로([[field|가역원과 체]]의 (3)) $\omega^3 = -1$이다. $-1 = \omega^3 \ne 1$이므로 $1 + 1 \ne 0$이다. $\omega = -1$이면 $\omega^2 = 1$이 되어 어긋나므로 $\omega + 1 \ne 0$이고 $c \ne 0$이다. $(\omega + 1)(\omega^2 - \omega + 1) = \omega^3 + 1 = 0$에서 $\omega^2 - \omega + 1 = 0$, 곧 $\omega - 1 = \omega^2$이다.

**(1)의 (ii).** $0 \le i < 6m$인 정수는 $0 \le k \le 5$, $0 \le j < m$인 $k$, $j$로 $i = km + j$로 한 가지로 쓰이므로([[division-theorem|나눗셈 정리]]), $F^{\times}$는 서로소인 여섯 집합 $\omega^k S$($0 \le k \le 5$)의 합집합이고 저마다 원소가 $m$개이다. $E = S \cup \omega^2 S \cup \omega^4 S$이고 $\omega E = \omega S \cup \omega^3 S \cup \omega^5 S$이므로 첫 문장이 성립한다. $\omega^6 = 1$이므로 $\omega^2 E = \omega^2 S \cup \omega^4 S \cup S = E$이다. $-E = \omega^3 E = \omega(\omega^2 E) = \omega E$이다.

**(2).** $v = |X| = 2q + 1 = 12m + 3$이다.

*평행류.* $\mathcal{P}_0$의 블록의 세 점은 서로 다르다. $e \ne 0$이고 $\omega \ne 1$이므로 $e \ne \omega e$이고, $s \ne 0$이고 $\omega$, $\omega^3$, $\omega^5$가 서로 다르며 $c \ne 0$이기 때문이다. $X$의 모든 점이 $\mathcal{P}_0$의 블록 하나에만 드는 것을 보자. $\infty$, $0_1$, $0_2$는 첫째 블록에만 든다. $x \ne 0$이면 (1)의 (ii)에 의해 $x$는 $E$와 $\omega E$ 가운데 하나에만 들고, $x_1$이 드는 블록은 앞의 경우 $e = x$, 뒤의 경우 $e = \omega^{-1}x$인 것 하나이다. $c^{-1}x$가 $E$에 들면 $x_2$가 드는 블록은 $e = c^{-1}x$인 둘째 종류의 것 하나이고, $\omega E = \omega S \cup \omega^3 S \cup \omega^5 S$에 들면 셋째 종류의 것 하나이다. 따라서 $\mathcal{P}_0$은 평행류이다. $\tau_a$는 전단사이므로($\tau_{-a}$가 역함수이다) $\mathcal{P}_a$도 평행류이다.

*두 점을 담은 블록.* 평행류는 $F$로 첨수가 붙어 있고 $2\,|F| = 2q = v - 1$이다. 커크먼 삼중계의 (3)을 쓰려면 서로 다른 두 점마다 둘을 담은 $\mathcal{P}_a$의 블록이 있는 것을 보이면 된다.

- $\infty$와 $x_1$, $\infty$와 $x_2$, $x_1$과 $x_2$: $\tau_x(\{\infty, 0_1, 0_2\}) = \{\infty, x_1, x_2\}$에 든다.
- $x_1$과 $y_1$, $x \ne y$: (1)의 (ii)에 의해 $y - x$는 $E$나 $\omega E = -E$에 든다. 뒤의 경우에는 $x - y \in E$이므로 두 점의 이름을 바꾸어 $y - x \in E$라 해도 된다. $E = \omega^2 E$이므로 $y - x = \omega^2 e$인 $e \in E$가 있다. $\omega e - e = \omega^2 e$이므로 $a = x - e$라 하면 $\tau_a(e_1) = x_1$이고 $\tau_a((\omega e)_1) = (x + \omega^2 e)_1 = y_1$이다.
- $x_1$과 $y_2$, $x \ne y$: $2 = 1 + 1$로 쓰면 $c - 1 = 2^{-1}(\omega - 1) = 2^{-1}\omega^2$이고 $c - \omega = 2^{-1}(1 - \omega) = -2^{-1}\omega^2$이다. $w = 2\omega^{-2}(y - x)$는 $0$이 아니므로 $E$나 $-E$에 든다. $w \in E$이면 $e = w$로 두어 $ce - e = y - x$이고, $a = x - e$라 하면 $\tau_a$는 $e_1$을 $x_1$로, $(ce)_2$를 $y_2$로 보낸다. $w \in -E$이면 $e = -w$로 두어 $ce - \omega e = y - x$이고, $a = x - \omega e$라 하면 $\tau_a$는 $(\omega e)_1$을 $x_1$로, $(ce)_2$를 $y_2$로 보낸다.
- $x_2$와 $y_2$, $x \ne y$: $\kappa = (\omega^2 - 1)c\omega$로 두면 $\omega^2 \ne 1$이므로 $\kappa \ne 0$이다. $\kappa^{-1}(y - x)$는 $E$나 $-E$에 들므로, 두 점의 이름을 바꾸어 $E$에 든다고 해도 된다. 곧 $y - x = \kappa\omega^{2j}s$인 $s \in S$와 $j \in \{0, 1, 2\}$가 있다. $z = c\omega^{2j+1}s$로 두면 $\omega^2 z - z = y - x$이다. $\omega^6 = 1$이므로 $z_2$와 $(\omega^2 z)_2 = (c\omega^{2j+3}s)_2$는 둘 다 $s$가 정하는 셋째 종류의 블록에 든다. $a = x - z$라 하면 $\tau_a$는 이 두 점을 $x_2$, $y_2$로 보낸다.

그러므로 커크먼 삼중계의 (3)에 의해 $(X, \mathcal{L})$은 $\operatorname{KTS}(2q + 1)$이고 $\{\mathcal{P}_a : a \in F\}$는 분해이다.

*둘째 층.* $x \ne y$이면 $x_2$와 $y_2$를 담은 $\mathcal{L}$의 블록은 하나뿐이고, 위의 마지막 경우에서 찾은 블록이 그것이다. 이 블록은 셋째 종류의 블록을 $\tau_a$로 옮긴 것이므로 $F \times \{2\}$에 포함된다. 따라서 $F \times \{2\}$의 서로 다른 두 점마다 $\mathcal{L}_2$의 블록이 정확히 하나 있고, $|F \times \{2\}| = q \ge 7$이므로 $\operatorname{STS}(q)$이다.

**(3).** $\mathbb{Z}_7$에서 $[3]$의 거듭제곱은 $[3]$, $[2]$, $[6]$, $[4]$, $[5]$, $[1]$이므로 위수가 $6$이고 $[3]$은 $\mathbb{Z}_7^{\times}$의 생성원이다. $q = 7$이므로 $m = 1$, $\omega = [3]$이고, $[2][4] = [1]$이므로 $c = [4]([1] + [3]) = [16] = [2]$이다. $S = \{[1]\}$이고 $E = \{[1], [3]^2, [3]^4\} = \{[1], [2], [4]\}$이다. $e = [1], [2], [4]$에서 $(e, \omega e, ce)$는 $([1], [3], [2])$, $([2], [6], [4])$, $([4], [5], [1])$이고, $(c\omega, c\omega^3, c\omega^5) = ([6], [5], [3])$이다. 나머지는 (2)이다.

**(4).** [[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (5)에 의해 원소가 $p^r$개인 체가 있으므로 (2)를 쓴다.
:::

## 예시와 반례

:::example[이레 동안의 산책]
(3)의 열다섯 점에 이름을 붙입니다. $\infty$는 O, 첫째 반의 $0_1, \dots, 6_1$은 A, B, C, D, E, F, G, 둘째 반의 $0_2, \dots, 6_2$는 a, b, c, d, e, f, g입니다. $\mathcal{P}_0$부터 $\mathcal{P}_6$까지를 하루에 하나씩 쓰면 첫째 날부터 이레째 날까지의 줄은 다음과 같습니다.

1. OAa, BDc, CGe, EFb, gfd
2. OBb, CEd, DAf, FGc, age
3. OCc, DFe, EBg, GAd, baf
4. ODd, EGf, FCa, ABe, cbg
5. OEe, FAg, GDb, BCf, dca
6. OFf, GBa, AEc, CDg, edb
7. OGg, ACb, BFd, DEa, fec

A 는 이레 동안 O 와 a, D 와 f, G 와 d, B 와 e, F 와 g, E 와 c, C 와 b 를 차례로 만납니다. 나머지 열네 명을 한 번씩 만났습니다. 날마다 마지막에 적은 줄에는 둘째 반 학생만 서고, 이 일곱 줄이 점 일곱 개의 슈타이너 삼중계입니다.
:::

:::example[소수가 아닌 q]
$q = 25$이면 $25 \equiv 1 \pmod 6$이므로 (4)에서 $\operatorname{KTS}(51)$을 얻습니다. 원소가 $25$개인 체는 $\mathbb{Z}_{25}$가 아닙니다. $q = 13$, $19$에서는 $\operatorname{KTS}(27)$, $\operatorname{KTS}(39)$를 얻습니다.
:::

:::counterexample[가운데가 아닌 수를 c로 쓰면]
$F = \mathbb{Z}_7$에서 $c = [2]$ 대신 $[1]$을 써 봅시다. $e = [1]$인 블록은 $\{1_1, 3_1, 1_2\}$가 됩니다. 그런데 $1_1$과 $1_2$는 $\tau_{[1]}$로 옮긴 $\{\infty, 1_1, 1_2\}$에도 함께 듭니다. 두 점이 두 번 만나므로 슈타이너 삼중계가 아닙니다. 하루치 묶음은 여전히 모든 점을 한 번씩 덮지만, 그것만으로는 모자랍니다.
:::

:::counterexample[이 구성이 닿지 않는 위수]
$21 \equiv 3 \pmod 6$이므로 $v = 21$은 [[kirkman-triple-system|커크먼 삼중계]]의 위수의 조건을 만족합니다. 그러나 $21 = 2q + 1$이면 $q = 10$이고, $10$은 소수의 거듭제곱이 아니며 $6$으로 나눈 나머지도 $4$입니다. (4)는 이 위수에 대해서는 아무것도 말하지 않습니다.
:::

## 확인 질문

:::check[(4)로 얻는 $100$ 이하의 위수는 무엇입니까?]
$v = 2q + 1 \le 100$이면 $q \le 49$입니다. $6$으로 나눈 나머지가 $1$이고 소수의 거듭제곱인 $q$는 $7$, $13$, $19$, $25$, $31$, $37$, $43$, $49$이므로 $v$는 $15$, $27$, $39$, $51$, $63$, $75$, $87$, $99$입니다.
:::

:::check[이레의 산책에서 B 와 f 는 언제 같은 줄에 섭니까? 증명의 방법으로 구해 보십시오.]
B 는 $1_1$, f 는 $5_2$이므로 $y - x = [4]$입니다. $\omega^2 = [2]$이고 $[2]^{-1} = [4]$이므로 $w = [2][4][4] = [32] = [4] \in E$입니다. $e = [4]$이고 $a = [1] - [4] = [4]$이므로 $\mathcal{P}_4$, 곧 다섯째 날입니다. 블록은 $\tau_{[4]}(\{4_1, 5_1, 1_2\}) = \{1_1, 2_1, 5_2\}$이고 예시의 BCf 입니다.
:::
