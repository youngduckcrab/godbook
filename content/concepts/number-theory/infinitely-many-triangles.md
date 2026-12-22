---
title: 넓이가 같은 직각삼각형은 무한히 많다
title_en: Infinitely Many Right Triangles of the Same Area
aliases: [합동수의 삼각형은 무한히 많다, infinitely many rational right triangles]
kind: corollary
field: number-theory
msc: ["11D09", "11G05"]
level: undergrad
summary: 넓이가 n 이고 세 변이 유리수인 직각삼각형이 하나 있으면 그런 삼각형이 무한히 많다. 삼각형에 대응하는 타원곡선의 점을 차례로 1배, 2배, 3배 한 점들에서 나오는 삼각형은 빗변의 길이가 모두 다르다. 공차가 n 인 등차수열을 이루는 유리수의 제곱 세 개도 하나가 있으면 무한히 많다.
requires: [order-properties-of-reals, absolute-value, order-of-an-element, finite-set, natural-numbers-are-infinite, subset-of-finite-set, image-of-finite-set, congruent-number, points-of-an-elliptic-curve, group-law-on-elliptic-curve, doubling-formula, congruent-number-curve, doubles-on-congruent-number-curve, torsion-of-congruent-number-curve]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "6.5.3절 The Congruent Number Problem, Proposition 6.5.7, p.143, Example 6.5.11 의 끝, p.144, Theorem 6.5.14 와 그 뒤의 문단, p.145"
    checked: original
    note: "(2)는 출처 Theorem 6.5.14 이다. 출처는 증명하지 않고, 꼬임 부분군을 구하면 삼각형과 점의 전단사에서 무한히 많다는 것이 나온다고만 설명한다. 이 항목도 그 길을 따르고, 부호를 떼어도 무한히 많다는 것을 빗변의 비교로 덧붙여 확인한다. Example 6.5.11 은 n = 5 에서 삼각형을 하나 더 만든 뒤 'This example foreshadows Theorem 6.5.14' 라고 적는다. (3)은 (2)의 삼각형을 Proposition 6.5.7 의 대응으로 옮긴 것이다."
  - ref: halbeisen-hungerbuhler-congruent
    loc: "1절 Introduction, Theorem 1, p.3; 2절 A Theorem of Fermat, 첫 문단과 Theorem 3, p.3–4"
    checked: original
    note: "Theorem 1 의 끝 문장이 (2)와 같은 진술이다. 다만 출처의 세쌍은 음수를 허락한다. 2절의 첫 문단은 페르마가 자기 알고리즘에서 그런 삼각형이 무한히 많이 나온다고 주장했고 증명은 주지 않았다고 적는다. Theorem 3 은 페르마의 작도를 되풀이해 얻는 삼각형들의 빗변의 길이가 모두 다르다는 것으로, 점으로 말하면 1배, 2배, 4배, 8배 한 점들의 빗변을 견주는 것이다. (1)은 모든 자연수 배를 견주며, 출처의 2 의 지수를 따지는 증명 대신 위수가 무한하다는 것을 쓴다."
  - ref: dalawat-congruent-numbers
    loc: "§1 Congruent numbers, Corollary 8, p.6, Corollary 9 뒤의 목록, p.7"
    checked: original
    note: "Corollary 8 은 제곱 인수가 없는 합동수에 대한 (2)이다. 출처는 접선을 되풀이하여 긋는 과정이 끝나지 않는다는 것에서 얻으며, 그것은 증명하지 않고 꼬임점을 다루는 뒤의 문단을 가리킨다. p.7 의 목록은 d − 6, d, d + 6 이 모두 유리수의 제곱인 d 를 넷 적으며, 그 첫 세 개는 예시 '넓이가 6 인 삼각형 셋'의 세 빗변의 반을 제곱한 것이고, 첫 두 개가 예시 '간격이 6 인 세 제곱'의 두 수이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$이 자연수라 하자. $\operatorname{Tri}(n)$, $\operatorname{Pt}(n)$, $g_n$은 [[congruent-number-curve|합동수와 타원곡선]]의 것이고, 정수배 $k \cdot P$는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 군 $E_{-n^2,0}(\mathbb{Q})$의 것이다. 합동수는 [[congruent-number|합동수]]의 것이고, 무한집합은 [[finite-set|유한집합]]의 것이다. $\operatorname{Tri}(n)$의 원소 가운데 세 수가 모두 양수인 것을 넓이가 $n$인 **유리수 직각삼각형**이라 하고 셋째 수를 그 빗변이라 한다. 다음이 성립한다.

1. (서로 다른 빗변) $P \in \operatorname{Pt}(n)$이라 하자. 모든 자연수 $k$에서 $k \cdot P \in \operatorname{Pt}(n)$이다. $(\alpha_k, \beta_k, \gamma_k) = g_n(k \cdot P)$라 하면 $(|\alpha_k|, |\beta_k|, |\gamma_k|)$는 넓이가 $n$인 유리수 직각삼각형이고, $k \ne l$인 자연수 $k$, $l$에 대하여 빗변 $|\gamma_k|$와 $|\gamma_l|$은 다르다.
2. (무한히 많다) $n$이 합동수이면, 넓이가 $n$인 유리수 직각삼각형의 빗변이 되는 유리수 전체의 집합은 무한집합이다. 따라서 넓이가 $n$인 유리수 직각삼각형 전체의 집합도 무한집합이다.
3. (등차수열을 이루는 세 제곱) $n$이 합동수이면, $r - n$, $r$, $r + n$이 모두 유리수의 제곱인 유리수 $r$ 전체의 집합은 무한집합이다.
:::

:::english
Let $n$ be a natural number. $\operatorname{Tri}(n)$, $\operatorname{Pt}(n)$ and $g_n$ are those of the entry on congruent numbers and elliptic curves, and the integer multiple $k \cdot P$ is taken in the group $E_{-n^2,0}(\mathbb{Q})$ of the entry on the group law on an elliptic curve. Congruent numbers are as in the entry on congruent numbers, and infinite sets are as in the entry on finite sets. An element of $\operatorname{Tri}(n)$ whose three numbers are all positive is called a **rational right triangle** of area $n$, and its third number is called its hypotenuse. The following hold.

1. (Distinct hypotenuses) Let $P \in \operatorname{Pt}(n)$. For every natural number $k$ we have $k \cdot P \in \operatorname{Pt}(n)$. If $(\alpha_k, \beta_k, \gamma_k) = g_n(k \cdot P)$, then $(|\alpha_k|, |\beta_k|, |\gamma_k|)$ is a rational right triangle of area $n$, and for natural numbers $k \ne l$ the hypotenuses $|\gamma_k|$ and $|\gamma_l|$ are different.
2. (Infinitely many) If $n$ is a congruent number, the set of all rational numbers that are hypotenuses of rational right triangles of area $n$ is infinite. Hence the set of all rational right triangles of area $n$ is also infinite.
3. (Three squares in arithmetic progression) If $n$ is a congruent number, the set of all rational numbers $r$ such that $r - n$, $r$, $r + n$ are all squares of rational numbers is infinite.
:::

## 직관

넓이가 $6$인 유리수 직각삼각형은 $(3, 4, 5)$ 말고도 있습니다. $\left(\frac{7}{10}, \frac{120}{7}, \frac{1201}{70}\right)$도 넓이가 $6$입니다. 이런 삼각형이 몇 개나 있을까요? 하나라도 있으면 끝없이 많습니다.

삼각형에 대응하는 점 $P$의 위수가 무한하므로 $P$, $2 \cdot P$, $3 \cdot P$, …는 모두 다른 점입니다. 점마다 삼각형이 하나씩 나오니 삼각형도 무한히 많다고 말하고 싶어집니다. 한 가지를 더 살펴야 합니다. 점에서 나오는 세 수에는 음수가 섞일 수 있어서, 다른 점이 절댓값을 취하면 같은 삼각형이 될 수도 있기 때문입니다. $P$와 $-P$가 그렇습니다.

빗변이 이 문제를 풀어 줍니다. 빗변의 반을 제곱하면 $2 \cdot P$의 $x$좌표입니다. 그래서 두 점의 빗변이 같으면 두 배인 점이 같거나 부호만 다르고, $k \cdot P$와 $l \cdot P$에서 이런 일이 일어나려면 $k = l$이어야 합니다.

## 증명

:::idea
$|\gamma_k| = |\gamma_l|$이면 $2k \cdot P$와 $2l \cdot P$의 $x$좌표가 같으므로 $2k \cdot P = \pm 2l \cdot P$이다. $P$의 위수가 무한하므로 $k = l$이다. (2)와 (3)은 자연수마다 다른 수가 하나씩 대응한다는 데서 나온다.
:::

:::hint
[[doubles-on-congruent-number-curve|합동수 곡선의 두 배인 점]]의 (2)는 빗변과 두 배인 점의 $x$좌표를 이어 줍니다. $x$좌표가 같은 두 점은 어떤 관계인가요?
:::

:::proof
**(1)** [[torsion-of-congruent-number-curve|합동수 곡선의 꼬임점]]의 (3)에 의해 $P$의 위수는 무한하다. $k$가 자연수라 하자. $k \cdot P \notin \operatorname{Pt}(n)$이면 $k \cdot P$는 $\mathbf{o}$이거나 $y$좌표가 $0$인 점이고, [[doubling-formula|배점 공식]]의 (2)에 의해 $2k \cdot P = 2 \cdot (k \cdot P) = \mathbf{o}$이다. 이것은 위수가 무한하다는 것과 어긋난다. 따라서 $k \cdot P \in \operatorname{Pt}(n)$이다. 합동수와 타원곡선의 (3)의 (ii)에 의해 $(|\alpha_k|, |\beta_k|, |\gamma_k|)$는 $\operatorname{Tri}(n)$의 원소이고 세 수가 모두 양수이다.

$k$와 $l$이 자연수이고 $|\gamma_k| = |\gamma_l|$이라 하자. 합동수 곡선의 두 배인 점의 (1), (2)에 의해 $2k \cdot P$와 $2l \cdot P$는 좌표를 갖는 점이고 그 $x$좌표는 각각 $(\gamma_k/2)^2$과 $(\gamma_l/2)^2$이다. [[absolute-value|절댓값]]의 (5)에 의해 $\gamma_k^2 = |\gamma_k|^2 = |\gamma_l|^2 = \gamma_l^2$이므로 두 $x$좌표는 같다. [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 (2)에 의해
$$
\begin{gathered}
2k \cdot P = 2l \cdot P \quad \text{이거나} \\
2k \cdot P = -(2l \cdot P) = (-2l) \cdot P
\end{gathered}
$$
이다. $P$의 위수가 무한하므로 [[order-of-an-element|원소의 위수]]의 (4)에 의해 첫째 경우에는 $2k = 2l$이고 둘째 경우에는 $2k = -2l$이다. $k$와 $l$은 양수이므로 둘째 경우는 일어나지 않고, $k = l$이다.

**(2)** $n$이 합동수이면 합동수와 타원곡선의 (2)에 의해 $P \in \operatorname{Pt}(n)$이 있다. 그런 $P$ 하나를 잡고 (1)의 $\gamma_k$를 생각하자. 넓이가 $n$인 유리수 직각삼각형의 빗변이 되는 유리수 전체의 집합을 $H$라 하고 $H_0 = \{|\gamma_k| : k \in \mathbb{N}\}$이라 하자. (1)에 의해 $H_0 \subseteq H$이고, $k$에 $|\gamma_k|$를 대응시키는 함수 $\mathbb{N} \to H_0$은 전단사이다. $H$가 유한집합이면 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $H_0$도 유한집합이고, 유한집합의 (F3), (F4)에 의해 $\mathbb{N}$도 유한집합이 된다. 이것은 [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 1과 어긋난다. 따라서 $H$는 무한집합이다.

넓이가 $n$인 유리수 직각삼각형 전체의 집합을 $T$라 하자. $T$의 원소에 그 빗변을 대응시키는 함수 $T \to H$는 $H$의 정의에 의해 전사이다. $T$가 유한집합이면 [[image-of-finite-set|유한집합의 상]]의 4에 의해 $H$도 유한집합이 되므로, $T$는 무한집합이다.

**(3)** 그런 유리수 $r$ 전체의 집합을 $R$이라 하자. $\gamma \in H$이면 넓이가 $n$이고 빗변이 $\gamma$인 유리수 직각삼각형 $(\alpha, \beta, \gamma)$가 있고, $(\alpha \pm \beta)^2 = \gamma^2 \pm 4n$이므로
$$
\begin{aligned}
\left(\frac{\gamma}{2}\right)^2 - n &= \left(\frac{\alpha - \beta}{2}\right)^2, \\
\left(\frac{\gamma}{2}\right)^2 + n &= \left(\frac{\alpha + \beta}{2}\right)^2
\end{aligned}
$$
이다. 따라서 $\gamma$에 $(\gamma/2)^2$을 대응시키는 것은 함수 $H \to R$이다. $H$의 원소는 양수이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (iv)에 의해 이 함수는 단사이다. $R$이 유한집합이면 이 함수의 상 $R_0$도 유한집합이고, $H$에서 $R_0$으로의 전단사가 있으므로 유한집합의 (F3), (F4)에 의해 $H$도 유한집합이 된다. 이것은 (2)와 어긋난다. 따라서 $R$은 무한집합이다.
:::

## 예시와 반례

:::example[넓이가 6 인 삼각형 셋]
$P = (-3, 9)$에서 시작합니다. $P$는 $(3, 4, 5)$를, $2 \cdot P = \left(\frac{25}{4}, -\frac{35}{8}\right)$은 $\left(\frac{7}{10}, \frac{120}{7}, \frac{1201}{70}\right)$을 줍니다. 두 점을 더하면
$$
3 \cdot P = \left(-\frac{1587}{1369},\ -\frac{321057}{50653}\right)
$$
이고 이 점은 삼각형
$$
\left(\frac{4653}{851},\ \frac{3404}{1551},\ \frac{7776485}{1319901}\right)
$$
를 줍니다. 두 변의 곱은 $\frac{4653}{1551} \cdot \frac{3404}{851} = 3 \cdot 4 = 12$이므로 넓이가 $6$입니다. (1)은 이렇게 얻는 빗변이 되풀이되지 않는다고 말합니다.
:::

:::example[간격이 6 인 세 제곱]
위의 삼각형 셋 가운데 앞의 둘에서 빗변의 반을 제곱하면 $\left(\frac{5}{2}\right)^2 = \frac{25}{4}$와 $\left(\frac{1201}{140}\right)^2 = \frac{1442401}{19600}$입니다. 첫째 것에서 $6$을 빼고 더하면 $\left(\frac{1}{2}\right)^2$과 $\left(\frac{7}{2}\right)^2$이고, 둘째 것에서 빼고 더하면 $\left(\frac{1151}{140}\right)^2$과 $\left(\frac{1249}{140}\right)^2$입니다.
:::

:::counterexample[다른 점이 같은 삼각형을 주는 경우]
$n = 6$일 때 $(-3, 9)$, $(-3, -9)$, $(12, 36)$, $(12, -36)$은 서로 다른 네 점이지만 $g_6$의 값은 차례로 $(3, 4, 5)$, $(-3, -4, -5)$, $(-3, -4, 5)$, $(3, 4, -5)$이고, 절댓값을 취하면 모두 $(3, 4, 5)$입니다. 점이 무한히 많다는 것에서 삼각형이 무한히 많다는 것으로 바로 넘어갈 수 없는 까닭이 이것입니다.
:::

:::counterexample[세 변이 모두 정수인 경우]
넓이가 $6$이고 세 변이 자연수인 직각삼각형은 $(3, 4, 5)$와 두 변의 자리를 바꾼 것뿐입니다. $ab = 12$인 자연수의 쌍은 $1 \cdot 12$, $2 \cdot 6$, $3 \cdot 4$와 순서를 바꾼 것이고, $1 + 144 = 145$와 $4 + 36 = 40$은 제곱수가 아닙니다. (2)는 변이 유리수일 때의 이야기입니다.
:::

## 확인 질문

:::check[넓이가 $n$인 두 유리수 직각삼각형이 빗변은 다르면서 서로 닮을 수 있나요?]
없습니다. 닮음비가 $\rho > 0$이면 넓이의 비는 $\rho^2$입니다. 두 넓이가 모두 $n$이면 $\rho^2 = 1$이므로 $\rho = 1$이고 빗변도 같습니다. 따라서 (1)의 삼각형들은 어느 둘도 닮지 않았습니다.
:::

:::check[$n$이 합동수가 아니면 (3)의 집합은 어떻게 되나요?]
공집합입니다. [[congruent-number|합동수]]의 (4)에 의해 그런 유리수 $r$이 하나라도 있으면 $n$은 합동수입니다. 그래서 이 집합은 공집합이거나 무한집합이고, 원소를 하나나 열 개처럼 유한 개만 갖는 일은 없습니다.
:::
