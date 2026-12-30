---
title: 매끄러운 삼차곡면의 스물일곱 직선
title_en: The Twenty-Seven Lines on a Smooth Cubic Surface
aliases: [삼차곡면의 27개 직선, 케일리–새먼 정리, 스물일곱 직선, twenty-seven lines, 27 lines on a cubic surface, Cayley–Salmon theorem]
kind: theorem
field: algebraic-geometry
msc: ["14J26", "14N05", "14N10"]
level: undergrad
summary: 대수적으로 닫힌 체 위의 매끄러운 삼차곡면에는 직선이 정확히 27개 있다. 직선마다 다른 직선 열 개와 만나고 열여섯 개와는 만나지 않으며, 곡면을 세 직선으로 자르는 평면은 45개이다. 체의 표수와 곡면의 식이 무엇이든 수가 같다.
requires: [algebraically-closed-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, smooth-projective-hypersurface, projective-algebraic-set, projective-space-over-a-field, every-cubic-surface-contains-a-line, lines-meeting-a-line-on-a-cubic-surface, disjoint-union-count, counting-by-fibres, double-counting, finite-set]
proof: full
sources:
  - ref: mckean-rational-lines-cubic-surfaces
    loc: "1절의 첫 문단 (p.1), Lemma 3.1 (p.9), Lemma 2.8 의 증명 (p.8)"
    checked: original
    note: "Lemma 3.1 이 (4)이고, 출처는 고전적인 사실이라며 증명을 적지 않는다. (5)는 Lemma 2.8 의 증명에 있고, 직선마다 있는 다섯 평면을 차례로 보는 방법이 이 항목과 같다. p.1 은 ℝ 위의 매끄러운 삼차곡면의 실직선이 3, 7, 15, 27 개 가운데 하나라는 슐레플리의 결과를 적는다. '실수체 위에서는 직선이 27개보다 적을 수 있다'의 곡면은 3 개인 경우이다."
  - ref: kollar-rational-and-nonrational-varieties
    loc: "Exercise 13 의 풀이 (p.55–56)"
    checked: original
    note: "출처는 계수를 붙인 세제곱의 합의 27개 직선을 둘씩 묶는 세 방법으로 찾는다. '세제곱의 합에서 직선 하나와 만나는 열 직선'은 계수가 모두 1 인 경우의 이 목록에서 센다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "20절 (p.93), 26절 Exercise 2 (p.121)"
    checked: original
    note: "출처는 복소수체 위에서 (1)의 결과를 적고, 20절에서는 증명하지 않는다고 밝힌다. 26절은 그라스만 다양체의 코호몰로지로 기대되는 개수 27 을 끌어내게 한다. 이 항목은 한 평면의 세 직선에서 시작해 직접 센다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $S = k[X, Y, Z, W]$가 부정원이 넷인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며, $F \in S$가 [[smooth-projective-hypersurface|매끄러운]] $3$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이라 하자. 표수는 무엇이어도 된다. $X_F = \mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbb{P}^3(k)$로 쓴다. $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]], 직선과 평면은 [[projective-space-over-a-field|체 위의 사영공간]]의 것이고, $X_F$의 직선은 [[lines-meeting-a-line-on-a-cubic-surface|삼차곡면의 직선과 만나는 직선]]에서처럼 $X_F$에 포함되는 $\mathbb{P}^3(k)$의 직선이다. $H \cap X_F$가 서로 다른 세 직선의 합집합인 평면 $H$를 이 항목에서 $X_F$의 **세 직선 평면**(tritangent plane)이라 부른다.

다음이 성립한다.

1. (직선의 개수) $X_F$의 직선은 정확히 $27$개이다.
2. (만나는 직선) $X_F$의 직선마다, 그것과 만나는 다른 직선은 정확히 $10$개이고 만나지 않는 직선은 정확히 $16$개이다.
3. (세 직선 평면) $X_F$의 세 직선 평면은 정확히 $45$개이다. $X_F$의 직선마다 그것을 포함하는 세 직선 평면은 정확히 다섯이다.
4. (세 직선과 다른 직선) $H$가 세 직선 평면이고 $H \cap X_F$가 서로 다른 세 직선 $\ell_1, \ell_2, \ell_3$의 합집합이면, 이 셋이 아닌 $X_F$의 직선은 $\ell_1, \ell_2, \ell_3$ 가운데 정확히 하나와 만난다.
5. (만나지 않는 두 직선) $X_F$의 두 직선이 만나지 않으면, 둘 모두와 만나는 $X_F$의 직선은 정확히 다섯이다.
:::

:::english
Let $k$ be an algebraically closed field, let $S = k[X, Y, Z, W]$ be a polynomial ring in four variables, and let $F \in S$ be a smooth homogeneous polynomial of degree $3$. The characteristic is arbitrary. Write $X_F = \mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbb{P}^3(k)$. The set $\mathbf{Z}_{\mathbb{P}}$ is as in projective algebraic sets and the Zariski topology, lines and planes are as in projective space over a field, and, as in lines meeting a given line on a cubic surface, a line of $X_F$ is a line of $\mathbb{P}^3(k)$ contained in $X_F$. In this item a plane $H$ such that $H \cap X_F$ is the union of three distinct lines is called a **tritangent plane** of $X_F$.

The following hold.

1. (The number of lines) $X_F$ has exactly $27$ lines.
2. (Lines that meet) For every line of $X_F$, exactly $10$ other lines meet it and exactly $16$ lines do not meet it.
3. (Tritangent planes) $X_F$ has exactly $45$ tritangent planes. For every line of $X_F$ exactly five tritangent planes contain it.
4. (Three lines and the others) If $H$ is a tritangent plane and $H \cap X_F$ is the union of the three distinct lines $\ell_1, \ell_2, \ell_3$, then every line of $X_F$ other than these three meets exactly one of $\ell_1, \ell_2, \ell_3$.
5. (Two lines that do not meet) If two lines of $X_F$ do not meet, then exactly five lines of $X_F$ meet both.
:::

## 직관

평면은 직선으로 가득하고 이차곡면도 직선으로 덮여 있습니다. $4$차 이상에서는 직선이 하나도 없는 곡면이 있습니다. 그 사이에 있는 $3$차에서는 매끄럽기만 하면 언제나 정확히 $27$개입니다. 식의 계수를 바꾸면 직선들은 움직이지만, 곡면이 매끄러운 동안에는 수가 변하지 않습니다.

세는 방법은 한 평면에서 시작하는 것입니다. 곡면을 세 직선으로 자르는 평면 하나를 잡습니다. 공간의 직선은 이 평면에 들어 있거나 평면과 한 점에서 만납니다. 곡면의 다른 직선은 평면과 한 점에서 만나고, 그 점은 곡면 위에 있으므로 세 직선 가운데 하나 위에 있습니다. 그래서 다른 직선은 모두 세 직선 가운데 하나와 만납니다. 직선 하나와 만나는 직선이 열이라는 것은 [[lines-meeting-a-line-on-a-cubic-surface|이미 압니다]]. 세 직선에서 저마다 평면 안의 둘을 빼고 여덟씩 나오므로 $3 + 3 \cdot 8 = 27$입니다.

이 셈이 맞으려면 두 직선과 동시에 만나는 직선을 두 번 세지 않아야 합니다. 매끄러운 곡면에서 한 점을 지나는 직선들은 모두 접평면에 누워 있습니다. 그래서 평면의 두 직선이 만나는 점을 다른 직선이 지나려면 그 직선도 같은 평면에 있어야 하고, 그런 직선은 없습니다.

## 증명

아래에서 [[lines-meeting-a-line-on-a-cubic-surface|삼차곡면의 직선과 만나는 직선]]을 "앞 항목"이라 부릅니다. 접평면 $\mathbb{T}_p$도 그 항목의 것입니다.

:::idea
직선이 하나 있으면 앞 항목으로 세 직선 평면을 얻는다. 다른 직선이 이 평면과 만나는 점을 보면 (4)가 나오고, (4)로 직선을 세 무리로 나누면 (1)이 나온다. 나머지는 짝을 두 가지로 세는 것이다.
:::

:::hint
세 직선 평면에 들어 있지 않은 직선은 그 평면과 정확히 한 점에서 만납니다. 그 점이 세 직선 가운데 둘 위에 있으면 접평면은 무엇인가요?
:::

:::hint
(3)은 직선 $\ell$과 $\ell$을 포함하는 세 직선 평면 $H$의 짝을 세면 됩니다. 직선마다 다섯, 평면마다 셋입니다.
:::

:::proof
**준비.** 앞 항목의 (1)에 의해 평면에 포함되는 $X_F$의 직선은 많아야 셋이므로, $H$가 세 직선 평면이고 $H \cap X_F = \ell_1 \cup \ell_2 \cup \ell_3$이면 $H$에 포함되는 $X_F$의 직선은 $\ell_1, \ell_2, \ell_3$뿐이다. 한 평면의 두 직선은 만나고, 서로 다른 두 직선의 교집합은 한 점이다([[projective-space-over-a-field|체 위의 사영공간]]의 (4)의 (iii), (iv)).

**(4)** $m$이 $\ell_1, \ell_2, \ell_3$이 아닌 $X_F$의 직선이라 하자. $m$은 $H$에 포함되지 않으므로 $m \cap H$는 한 점 $p$이다(체 위의 사영공간의 (4)의 (iii), (iv)). $p \in H \cap X_F$이므로 $p$는 어떤 $\ell_i$ 위에 있다. $p$가 서로 다른 두 직선 $\ell_i$, $\ell_j$ 위에 있다고 하자. 앞 항목의 (2)에 의해 $\ell_i$, $\ell_j$, $m$은 모두 평면 $\mathbb{T}_p$에 포함된다. 서로 다른 두 직선 $\ell_i$, $\ell_j$를 포함하는 평면은 하나뿐이므로 $\mathbb{T}_p = H$이고 $m \subseteq H$이다. 이것은 모순이다. 따라서 $p$는 $\ell_1, \ell_2, \ell_3$ 가운데 정확히 하나 위에 있다. $\ell_i \subseteq H$이므로 $m \cap \ell_i \subseteq m \cap H = \{p\}$이고, $m$이 $\ell_i$와 만나는 것은 정확히 $p \in \ell_i$일 때이다. 그러므로 $m$은 셋 가운데 정확히 하나와 만난다.

**(1)** [[every-cubic-surface-contains-a-line|모든 삼차곡면은 직선을 품는다]]의 (1)에 의해 $X_F$의 직선이 있고, 앞 항목의 (3)에 의해 그것을 포함하는 세 직선 평면 $H$가 있다. $H \cap X_F = \ell_1 \cup \ell_2 \cup \ell_3$이라 하자. $i = 1, 2, 3$에서, $\ell_1, \ell_2, \ell_3$이 아니고 $\ell_i$와 만나는 $X_F$의 직선 전체의 집합을 $\mathcal{M}_i$라 하자. $\ell_i$와 만나는 다른 직선은 앞 항목의 (4)에 의해 $10$개이고, 그 가운데 둘은 $\ell_1, \ell_2, \ell_3$ 가운데 $\ell_i$가 아닌 것이다. 따라서 $\mathcal{M}_i$의 원소는 $8$개이다([[disjoint-union-count|서로소인 합집합의 개수]]의 (2)). (4)에 의해 $\mathcal{M}_1, \mathcal{M}_2, \mathcal{M}_3$은 둘씩 서로소이고, $\ell_1, \ell_2, \ell_3$이 아닌 $X_F$의 직선은 모두 이 가운데 하나에 속한다. [[counting-by-fibres|섬유로 나누어 세기]]의 (4)와 서로소인 합집합의 개수의 (1)에 의해 $X_F$의 직선은
$$
3 + 3 \cdot 8 = 27
$$
개이다.

**(2)** $\ell$이 $X_F$의 직선이면 만나는 다른 직선은 앞 항목의 (4)에 의해 $10$개이고, 만나지 않는 직선은 $27 - 1 - 10 = 16$개이다.

**(3)** 직선마다 다섯이라는 것은 앞 항목의 (3)이다. $\mathcal{A}$를 $X_F$의 직선 전체의 집합, $\mathcal{B}$를 세 직선 평면 전체의 집합이라 하자. 세 직선 평면은 모두 어떤 $\ell \in \mathcal{A}$를 포함하고 $\ell$마다 다섯뿐이므로 $\mathcal{B}$는 [[finite-set|유한집합]]이다. $\ell \subseteq H$인 짝 $(\ell, H) \in \mathcal{A} \times \mathcal{B}$를 생각하면 $\ell$마다 $H$가 다섯이고, $H$마다 $\ell$이 셋이다. [[double-counting|두 가지로 세기]]의 (5)에 의해
$$
27 \cdot 5 = |\mathcal{B}| \cdot 3
$$
이므로 $|\mathcal{B}| = 45$이다.

**(5)** $\ell$과 $m$이 만나지 않는 $X_F$의 두 직선이라 하자. $\ell$을 포함하는 다섯 세 직선 평면을 $H_1, \dots, H_5$라 하고, $H_i \cap X_F = \ell \cup a_i \cup a_i'$이라 하자. 앞 항목의 (4)에 의해 $\ell$과 만나는 다른 직선은 정확히 서로 다른 열 직선 $a_1, a_1', \dots, a_5, a_5'$이다. $m$은 $\ell$과 만나지 않으므로 $\ell, a_i, a_i'$이 아니다. (4)에 의해 $m$은 $\ell, a_i, a_i'$ 가운데 정확히 하나와 만나고 그것은 $\ell$이 아니므로, $a_i$와 $a_i'$ 가운데 정확히 하나와 만난다. $i$가 다섯이므로 $\ell$과 $m$ 모두와 만나는 직선은 정확히 다섯이다.
:::

## 예시와 반례

:::example[세제곱의 합에서 직선 하나와 만나는 열 직선]
$k$의 표수가 $3$이 아니고 $F = X^3 + Y^3 + Z^3 + W^3$이라 합시다. $\omega^3 = {\omega'}^3 = 1$이면 직선 $X + \omega Y = Z + \omega' W = 0$ 위에서 $F$는 $0$입니다. 네 부정원을 둘씩 나누는 방법이 셋이고 $1$의 세제곱근이 셋이므로 이런 직선은 $3 \cdot 9 = 27$개이고, 이것이 전부입니다. $\ell$을 $X + Y = Z + W = 0$이라 하고 $\ell$과 만나는 것을 셉시다.

- $X + \omega Y = Z + \omega' W = 0$은 $\omega = 1$이거나 $\omega' = 1$일 때 $\ell$과 만납니다. $\ell$ 자신을 빼면 $4$개입니다.
- $\ell$의 점은 $[x : -x : z : -z]$입니다. $X + \omega Z = Y + \omega' W = 0$에 넣으면 $x + \omega z = 0$, $x + \omega' z = 0$이므로 $\omega = \omega'$일 때 만나고, $3$개입니다.
- $X + \omega W = Y + \omega' Z = 0$에 넣으면 $x - \omega z = 0$, $x - \omega' z = 0$이므로 역시 $3$개입니다.

모두 $4 + 3 + 3 = 10$개입니다.
:::

:::counterexample[매끄럽지 않으면 직선이 무한히 많을 수 있다]
$F = X^3 + Y^3 + Z^3$은 $[0 : 0 : 0 : 1]$에서 값과 편도함수가 모두 $0$이므로 매끄럽지 않습니다. $a^3 + b^3 + c^3 = 0$이고 모두 $0$은 아닌 $(a, b, c)$마다, $[0 : 0 : 0 : 1]$과 $[a : b : c : 0]$을 지나는 직선은 곡면에 들어 있습니다. $a = 1$로 두고 $b$를 마음대로 정해도 $c^3 = -1 - b^3$인 $c$가 있으므로 이런 직선은 무한히 많습니다.
:::

:::counterexample[실수체 위에서는 직선이 27개보다 적을 수 있다]
$\mathbb{R}$ 위의 $X^3 + Y^3 + Z^3 + W^3$에는 직선이 셋뿐입니다. $\mathbb{R}$ 위의 직선이 곡면에 들어 있으면 같은 식이 정하는 $\mathbb{C}$ 위의 직선도 그러므로, 위에서 적은 $27$개 가운데 실수 계수로 정해지는 것만 찾으면 됩니다. $X + \omega Y = 0$ 위의 실수점은 $\omega$가 실수가 아니면 $X = Y = 0$을 만족하므로 $\omega = \omega' = 1$이어야 합니다. 그래서 $X + Y = Z + W = 0$, $X + Z = Y + W = 0$, $X + W = Y + Z = 0$의 셋입니다.
:::

## 확인 질문

:::check[만나는 직선의 쌍은 모두 몇이고, 세 직선 평면의 수와 어떻게 맞나?]
직선마다 $10$개와 만나므로 만나는 쌍은 $27 \cdot 10 / 2 = 135$개입니다. 만나는 두 직선은 평면 하나를 정하고 그 평면은 세 직선 평면입니다. 세 직선 평면마다 쌍이 셋 있으므로 $135 = 45 \cdot 3$으로 맞습니다.
:::

:::check[직선이 하나 있다는 것을 따로 증명해야 했던 까닭은?]
앞 항목은 직선이 하나 주어졌을 때 그 둘레의 직선을 셉니다. 직선이 하나도 없으면 셀 것이 없고, 그 경우를 막아 주지 않습니다. 직선이 적어도 하나 있다는 정리가 있어야 셈을 시작할 수 있습니다.
:::
