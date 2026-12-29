---
title: 예외형 근계와 분류의 완성
title_en: Exceptional Root Systems and Completion of the Classification
aliases: [예외 근계, E6 근계, E7 근계, E8 근계, F4 근계, G2 근계, 근계의 분류, 기약 근계의 분류, E8 격자의 근, exceptional root systems, root system E8, classification of root systems, classification of irreducible root systems]
kind: theorem
field: lie-groups
msc: ["17B22"]
level: undergrad
summary: "E₈, E₇, E₆, F₄, G₂형 근계를 좌표로 적고 밑과 근의 개수, 가장 높은 근을 확인한다. 이로써 딘킨 도형의 표에 있는 형마다 기약 근계가 있다. 공집합이 아닌 근계는 기약 성분의 형의 목록으로 동형을 빼고 정해지고, 모든 목록이 실제로 나온다."
requires: [classical-root-systems, classification-of-connected-dynkin-diagrams, cartan-matrix-of-a-root-system, cartan-matrix-determines-the-root-system, root-system, base-of-a-root-system, irreducible-root-system, standard-inner-product, standard-basis, independent-and-spanning-bounds, dimension-of-subspace, number-of-functions]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "23.3절 The root system F₄, Definition 23.8, Exercise 23.9–23.10 p.116; 23.4절 The root system E₈, Definition 23.11, Exercise 23.12–23.13 p.117; 23.5절 The root system E₇, Definition 23.14 p.117–118; 23.6절 The root system E₆, Definition 23.15 p.118; 23.2절 Theorem 23.7 p.115; 21.3절 Root systems of rank 2, Theorem 21.9 뒤의 문단 p.106"
    checked: original
    note: "E₈, E₇, E₆, F₄ 의 벡터는 출처와 같고, E₇ 과 E₆ 을 E₈ 에서 잘라 내는 방법도 같다. F₄ 의 단순근은 출처와 순서가 반대이다. 출처는 E₈ 과 F₄ 가 기약 근계라는 것과 그 밑을 연습문제로 남긴다. 이 항목은 정해진 길이를 갖는 벡터 전체로 보는 방법으로 증명을 채웠다. (6)의 (i)의 첫 문장은 출처의 Theorem 23.7 의 (ii)를 근계의 말로 적은 것이다. G₂ 를 출처는 두 단순근의 내적 6, 2, −3 으로 정하고, (5)의 밑의 내적도 이 수이다. 확인 질문 'E₈ 의 근 가운데 e₁ 과 수직인 것은 몇 개이고 어떤 근계를 이룰까요?' 의 D₇ 은 Exercise 23.13 에도 나온다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "2.3절 The Weyl group, Example 2.3.10 p.68; 3.2절 Finite root systems, Proposition 3.2.4 p.128–130, Table 6 p.129, Table 7 p.134"
    checked: original
    note: "출처는 예외형의 근의 계수를 컴퓨터로 모두 구해 유한하다는 것을 보인다. 이 항목은 좌표를 쓴다. (7)의 계수는 Table 7 의 것과 같다. Example 2.3.10 은 G₂ 의 양근 여섯의 계수를 구한다. 예 'E₈ 의 근 하나를 단순근으로 쓰기' 의 계수는 Table 6 의 E₈ 의 목록에 있는 13354321 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
근계는 [[root-system|근계]], 밑과 양근은 [[base-of-a-root-system|근계의 밑]], 기약 성분과 가장 높은 근은 [[irreducible-root-system|기약 근계와 가장 높은 근]], 형과 표는 [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]]의 것이다. $\mathbb{R}^N$에는 [[standard-inner-product|표준내적]]을 주고 $e_1, \dots, e_N$은 [[standard-basis|표준기저]]이다.

1. ($\mathrm{E}_8$형) $Q_8$을 다음 두 조건을 만족하는 $x \in \mathbb{R}^8$ 전체의 집합이라 하자: 좌표가 모두 정수이거나, 모두 정수에 $\tfrac{1}{2}$을 더한 수이다; 좌표의 합 $x_1 + \cdots + x_8$은 짝수이다. $\Phi(\mathrm{E}_8) = \{x \in Q_8 : \langle x, x \rangle = 2\}$는 $\mathbb{R}^8$ 안의 $\mathrm{E}_8$형 근계이다. 원소는 $240$개이고, 다음 두 가지이다.
   - $\pm e_i \pm e_j$($i < j$), $112$개
   - 좌표가 모두 $\tfrac{1}{2}$이나 $-\tfrac{1}{2}$이고 음수인 좌표가 짝수 개인 벡터, $128$개

   표의 번호에 맞는 번호 붙인 밑은
   $$
   \begin{aligned}
   \alpha_1 &= \tfrac{1}{2}(e_1 - e_2 - \cdots - e_7 + e_8), \\
   \alpha_2 &= e_7 + e_8, \\
   \alpha_i &= e_{10-i} - e_{11-i} \quad (3 \le i \le 8)
   \end{aligned}
   $$
   이다.
2. ($\mathrm{E}_7$형) $\Phi(\mathrm{E}_7) = \{x \in \Phi(\mathrm{E}_8) : x_1 + x_2 = 0\}$은 $\{x \in \mathbb{R}^8 : x_1 + x_2 = 0\}$ 안의 $\mathrm{E}_7$형 근계이다. 원소는 $126$개이고, (1)의 $\alpha_1, \dots, \alpha_7$이 표의 번호에 맞는 번호 붙인 밑이다.
3. ($\mathrm{E}_6$형) $\Phi(\mathrm{E}_6) = \{x \in \Phi(\mathrm{E}_8) : x_1 + x_2 = 0,\ x_2 = x_3\}$은 $\{x \in \mathbb{R}^8 : x_1 + x_2 = 0,\ x_2 = x_3\}$ 안의 $\mathrm{E}_6$형 근계이다. 원소는 $72$개이고, (1)의 $\alpha_1, \dots, \alpha_6$이 표의 번호에 맞는 번호 붙인 밑이다.
4. ($\mathrm{F}_4$형) $\Phi(\mathrm{F}_4)$를 $\mathbb{R}^4$의 다음 $48$개의 벡터의 집합이라 하자: $\pm e_i$ $8$개, $\pm e_i \pm e_j$($i < j$) $24$개, $\tfrac{1}{2}(\pm e_1 \pm e_2 \pm e_3 \pm e_4)$ $16$개. 이것은 $\mathbb{R}^4$ 안의 $\mathrm{F}_4$형 근계이고, 표의 번호에 맞는 번호 붙인 밑은
   $$
   \begin{gathered}
   e_2 - e_3, \quad e_3 - e_4, \quad e_4, \\
   \tfrac{1}{2}(e_1 - e_2 - e_3 - e_4)
   \end{gathered}
   $$
   이다.
5. ($\mathrm{G}_2$형) $H = \{x \in \mathbb{R}^3 : x_1 + x_2 + x_3 = 0\}$이라 하고, $\Phi(\mathrm{G}_2)$를 $e_i - e_j$($i \ne j$) $6$개와 $\pm(3e_i - e_1 - e_2 - e_3)$($1 \le i \le 3$) $6$개로 된 집합이라 하자. 이것은 $H$ 안의 $\mathrm{G}_2$형 근계이고, 표의 번호에 맞는 번호 붙인 밑은 $-2e_1 + e_2 + e_3$, $e_1 - e_2$이다.
6. (분류의 완성)
   - (i) 표의 도형마다 그것을 딘킨 도형으로 갖는 기약 근계가 있다. 두 기약 근계가 동형인 것은 정확히 형이 같을 때이다. 따라서 기약 근계는 동형을 빼고 $\mathrm{A}_\ell$($\ell \ge 1$), $\mathrm{B}_\ell$($\ell \ge 2$), $\mathrm{C}_\ell$($\ell \ge 3$), $\mathrm{D}_\ell$($\ell \ge 4$), $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$, $\mathrm{F}_4$, $\mathrm{G}_2$형의 것이 하나씩이다.
   - (ii) $r \ge 1$이고 $\mathrm{X}^{(1)}, \dots, \mathrm{X}^{(r)}$이 표의 형의 열이면(같은 것이 거듭 나와도 된다), 기약 성분을 $\Phi_1, \dots, \Phi_r$로 늘어놓아 $\Phi_j$가 $\mathrm{X}^{(j)}$형이 되게 할 수 있는 근계가 있다. 공집합이 아닌 두 근계가 동형인 것은 정확히 두 근계의 기약 성분의 형의 열이 순서를 빼고 같을 때이다.
7. (가장 높은 근) (1)–(5)의 밑에 관한 가장 높은 근과, 그 단순근의 계수를 번호 순서로 적은 것은 다음과 같다.
   - $\mathrm{E}_8$: $e_1 + e_2$, $\ (2, 3, 4, 6, 5, 4, 3, 2)$
   - $\mathrm{E}_7$: $e_1 - e_2$, $\ (2, 2, 3, 4, 3, 2, 1)$
   - $\mathrm{E}_6$: $\tfrac{1}{2}(e_1 - e_2 - e_3 + e_4 + \cdots + e_8)$, $\ (1, 2, 2, 3, 2, 1)$
   - $\mathrm{F}_4$: $e_1 + e_2$, $\ (2, 3, 4, 2)$
   - $\mathrm{G}_2$: $-e_1 - e_2 + 2e_3$, $\ (2, 3)$
:::

:::english
1. Let $Q_8$ be the set of $x\in\mathbb R^8$ whose coordinates are either all integers or all in $\frac12+\mathbb Z$, and whose coordinate sum is even. Then $\Phi(\mathrm E_8)=\{x\in Q_8:\langle x,x\rangle=2\}$ is a root system of type $\mathrm E_8$ in $\mathbb R^8$. It has $240$ elements: the $112$ vectors $\pm e_i\pm e_j$ ($i<j$), and the $128$ vectors with all coordinates $\pm\frac12$ and an even number of negative ones. A numbered base matching the table is $\alpha_1=\frac12(e_1-e_2-\dots-e_7+e_8)$, $\alpha_2=e_7+e_8$, $\alpha_i=e_{10-i}-e_{11-i}$ for $3\le i\le8$.
2. $\Phi(\mathrm E_7)=\{x\in\Phi(\mathrm E_8):x_1+x_2=0\}$ is a root system of type $\mathrm E_7$ in $\{x\in\mathbb R^8:x_1+x_2=0\}$, with $126$ elements and numbered base $\alpha_1,\dots,\alpha_7$.
3. $\Phi(\mathrm E_6)=\{x\in\Phi(\mathrm E_8):x_1+x_2=0,\ x_2=x_3\}$ is a root system of type $\mathrm E_6$ in $\{x\in\mathbb R^8:x_1+x_2=0,\ x_2=x_3\}$, with $72$ elements and numbered base $\alpha_1,\dots,\alpha_6$.
4. The $48$ vectors $\pm e_i$, $\pm e_i\pm e_j$ ($i<j$) and $\frac12(\pm e_1\pm e_2\pm e_3\pm e_4)$ form a root system $\Phi(\mathrm F_4)$ of type $\mathrm F_4$ in $\mathbb R^4$, with numbered base $e_2-e_3,\ e_3-e_4,\ e_4,\ \frac12(e_1-e_2-e_3-e_4)$.
5. The vectors $e_i-e_j$ ($i\neq j$) and $\pm(3e_i-e_1-e_2-e_3)$ form a root system $\Phi(\mathrm G_2)$ of type $\mathrm G_2$ with $12$ elements in $\{x\in\mathbb R^3:x_1+x_2+x_3=0\}$, with numbered base $-2e_1+e_2+e_3,\ e_1-e_2$.
6. (i) Every diagram of the table is the Dynkin diagram of an irreducible root system, and two irreducible root systems are isomorphic iff they have the same type. (ii) Every finite nonempty list of types, repetitions allowed, is the list of types of the irreducible components of some root system; two nonempty root systems are isomorphic iff their lists agree up to order.
7. The highest roots, with their coefficients in the numbering above, are: $\mathrm E_8$: $e_1+e_2$, $(2,3,4,6,5,4,3,2)$; $\mathrm E_7$: $e_1-e_2$, $(2,2,3,4,3,2,1)$; $\mathrm E_6$: $\frac12(e_1-e_2-e_3+e_4+\dots+e_8)$, $(1,2,2,3,2,1)$; $\mathrm F_4$: $e_1+e_2$, $(2,3,4,2)$; $\mathrm G_2$: $-e_1-e_2+2e_3$, $(2,3)$.
:::

## 직관

벡터 $240$개가 서로의 거울에 비쳐 다시 그 $240$개가 된다는 것을 하나씩 확인하려면 끝이 없습니다. 대신 좋은 방법이 있습니다. 덧셈과 뺄셈으로 닫힌 점들의 모임 $Q$를 먼저 놓고, 그 안에서 길이가 정해진 벡터를 모두 모으는 것입니다. 거울에 비추는 일은 근에서 다른 근의 정수배를 빼는 일이라 $Q$를 벗어나지 않고, 길이를 바꾸지도 않습니다. 그러니 비친 벡터도 저절로 모임 안에 있습니다. 확인할 것은 정수 조건 하나로 줄어듭니다.

$\mathrm{E}_8$의 $Q_8$은 정수 좌표의 점들에 "반 칸씩 밀린" 점들을 더한 것입니다. 반 칸씩 여덟 번 밀면 길이의 제곱이 $8 \times \tfrac{1}{4} = 2$가 되어 $e_i + e_j$의 길이와 꼭 맞습니다. 차원이 $8$이라서 생기는 우연입니다. 차원이 $4$이면 반 칸 밀린 점의 길이의 제곱은 $1$이 되어 $e_i$와 맞고, 이것이 $\mathrm{F}_4$입니다.

$\mathrm{E}_7$과 $\mathrm{E}_6$은 새로 만들 필요가 없습니다. $\mathrm{E}_8$의 도형에서 긴 가지의 끝점을 하나씩 떼어 낸 것이 $\mathrm{E}_7$과 $\mathrm{E}_6$의 도형이므로, 남은 단순근이 생성하는 부분공간 안의 근만 모으면 됩니다.

## 증명

:::idea
덧셈으로 닫힌 집합 안에서 정해진 길이의 벡터를 모두 모으면 반사로 닫힙니다. 밑은 이미 아는 D 계열이나 B 계열의 밑에 벡터 하나를 더한 것입니다. 첫째 좌표가 양수인 근이 새 단순근과 이미 아는 양근의 합임을 보이면 됩니다.
:::

:::hint
$x, y \in Q_8$의 내적이 정수임을, 좌표가 정수인지 정수에 $\tfrac{1}{2}$을 더한 수인지에 따라 나누어 보세요. 좌표의 합이 짝수라는 조건은 어디에서 쓰일까요?
:::

:::hint
$\alpha_2, \dots, \alpha_8$은 좌표 $2, \dots, 8$만 쓰는 D 계열의 밑입니다. 첫째 좌표가 $\tfrac{1}{2}$인 근에서 $\alpha_1$을 빼면 어떤 벡터가 남을까요?
:::

:::hint
(6)의 (ii)에서는 공간을 직교하는 조각으로 나누어 조각마다 기약 근계를 하나씩 놓으세요.
:::

:::proof
**(가) 닫힌 집합과 길이.** $E$가 유한차원 실내적공간이고 $Q \subseteq E$가 덧셈과 뺄셈으로 닫혀 있다고 하자. $M$이 양수의 유한집합이고 $\Phi = \{x \in Q : \langle x, x \rangle \in M\}$이 유한집합이며 $E$를 생성한다고 하자. 또 모든 $\alpha, \beta \in \Phi$에서 $n(\beta, \alpha)$가 정수이고, $\alpha, c\alpha \in \Phi$이면 $c$는 $1$이나 $-1$이라 하자. 그러면 $\Phi$는 근계이다. 남은 조건은 $s_\alpha(\beta) \in \Phi$인데, $s_\alpha(\beta) = \beta - n(\beta, \alpha)\alpha$는 정수배를 뺀 것이므로 $Q$에 속하고 $s_\alpha$는 직교사상이므로 $\langle s_\alpha(\beta), s_\alpha(\beta) \rangle = \langle \beta, \beta \rangle \in M$이다.

아래에서는 정수에 $\tfrac{1}{2}$을 더한 수를 반정수라 부른다.

**(1)** $h = \tfrac{1}{2}(e_1 + \cdots + e_8)$이라 하자. $Q_8$의 원소는 정수벡터 $a$이거나 $h + a$이다. 좌표의 합이 짝수라는 조건은 두 경우 모두 $a$의 좌표의 합이 짝수라는 것과 같다. $h$의 좌표의 합이 $4$이기 때문이다. $h + h = (1, \dots, 1)$도 좌표의 합이 짝수이므로 $Q_8$은 덧셈과 뺄셈으로 닫혀 있다. $a$, $b$가 좌표의 합이 짝수인 정수벡터이면 $\langle a, b \rangle$, $\langle h, a \rangle = \tfrac{1}{2}(a_1 + \cdots + a_8)$, $\langle h, h \rangle = 2$가 모두 정수이므로, $Q_8$의 두 원소의 내적은 정수이다.

$x \in Q_8$이고 $\langle x, x \rangle = 2$라 하자. 좌표가 정수이면 제곱의 합이 $2$이므로 두 좌표가 $\pm 1$이고 나머지는 $0$이다. 이런 벡터의 좌표의 합은 언제나 짝수이고, $28 \cdot 4 = 112$개이다. 좌표가 반정수이면 각 좌표의 제곱은 $\tfrac{1}{4}$ 이상이고 합이 $2$이므로 모든 좌표가 $\pm\tfrac{1}{2}$이다. 음수인 좌표가 $k$개이면 합은 $4 - k$이므로 $k$는 짝수이다. 부호 여덟 개 가운데 앞의 일곱 개를 마음대로 정하면 마지막 하나가 정해지므로 $2^7 = 128$개이다.

$\alpha, \beta \in \Phi(\mathrm{E}_8)$이면 $n(\beta, \alpha) = \langle \beta, \alpha \rangle$는 정수이고, $\alpha, c\alpha \in \Phi(\mathrm{E}_8)$이면 길이가 같으므로 $c^2 = 1$이다. (가)에서 남은 것은 생성이다.

(1)의 $\alpha_1, \dots, \alpha_8$을 보자. $\alpha_1$의 음수인 좌표는 여섯 개이므로 모두 $\Phi(\mathrm{E}_8)$의 원소이다. $f_i = e_{i+1}$($1 \le i \le 7$)로 두면 $\alpha_8, \alpha_7, \dots, \alpha_3, \alpha_2$는 차례로 $f_1 - f_2, f_2 - f_3, \dots, f_6 - f_7, f_6 + f_7$이다. 이것은 좌표 $2, \dots, 8$에서 본 $\Phi(\mathrm{D}_7)$의 밑이다. [[classical-root-systems|고전형 근계]]의 (1)과 (2)에 의해 이들은 일차독립이고, $2 \le i < j \le 8$인 $e_i - e_j$와 $e_i + e_j$는 이들의 $0$ 이상인 정수 계수 일차결합이다. 첫째 좌표가 $0$이 아닌 것은 $\alpha_1$뿐이므로 $\alpha_1, \dots, \alpha_8$은 일차독립이고, [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (3)에 의해 $\mathbb{R}^8$의 기저이다. 따라서 $\Phi(\mathrm{E}_8)$은 $\mathbb{R}^8$을 생성하고, (가)에 의해 근계이다.

이제 첫째 좌표가 양수인 근이 모두 $\alpha_i$의 $0$ 이상인 정수 계수 일차결합임을 보인다. 첫째 좌표가 음수인 근은 그런 근의 부호를 바꾼 것이고, 첫째 좌표가 $0$인 근은 $2 \le i < j \le 8$인 $\pm e_i \pm e_j$이므로, 이것이 보이면 밑이라는 것이 증명된다.
- $x_1 = \tfrac{1}{2}$인 근 $x$. $P = \{i : 2 \le i \le 7,\ x_i = \tfrac{1}{2}\}$라 하자. $x_8 = \tfrac{1}{2}$이면 $x - \alpha_1$은 $i \in P$인 $e_i$의 합이다. 음수인 좌표가 $6 - |P|$개이므로 $|P|$는 짝수이고, 이 합은 $e_i + e_j$ 꼴의 벡터 몇 개의 합이다. $x_8 = -\tfrac{1}{2}$이면 $x - \alpha_1$은 $i \in P$인 $e_i$의 합에서 $e_8$을 뺀 것이다. 음수인 좌표가 $7 - |P|$개이므로 $|P|$는 홀수이고, 이 벡터는 $e_i - e_8$ 하나와 $e_i + e_j$ 꼴의 벡터 몇 개의 합이다.
- $e_1 + e_j$와 $e_1 - e_j$($2 \le j \le 8$). $1$과 $j$가 아닌 번호는 여섯 개이다. $\eta$가 $1$이나 $-1$일 때 $e_1 + \eta e_j$는, 첫째 좌표가 $\tfrac{1}{2}$, $j$번째 좌표가 $\tfrac{1}{2}\eta$이고 나머지 여섯 좌표의 부호가 서로 반대인 두 벡터의 합이다. 나머지 좌표에서 음수의 개수를 한쪽은 $k$, 다른 쪽은 $6 - k$로 하고 $k$의 홀짝을 $\eta = 1$이면 짝수, $\eta = -1$이면 홀수로 고르면 두 벡터는 모두 근이다. 둘 다 앞의 경우이다.

끝으로 딘킨 도형을 본다. 근의 길이의 제곱이 모두 $2$이므로 $i \ne j$일 때 $c_{ij} = \langle \alpha_i, \alpha_j \rangle$이다. $\alpha_2, \dots, \alpha_8$ 사이의 변은 $\mathrm{D}$ 계열의 도형에서 $\{2, 4\}$와 $\{i, i+1\}$($3 \le i \le 7$)이다. $\langle \alpha_1, \alpha_2 \rangle = \tfrac{1}{2}(-1 + 1) = 0$, $\langle \alpha_1, \alpha_3 \rangle = \tfrac{1}{2}(-1 - 1) = -1$이고, $4 \le i \le 8$이면 $\alpha_i$의 $0$이 아닌 두 좌표는 $2$번째부터 $7$번째 사이에 있으므로 $\langle \alpha_1, \alpha_i \rangle = \tfrac{1}{2}(-1 + 1) = 0$이다. 따라서 도형은 표의 $\mathrm{E}_8$이다. 이 도형은 연결되어 있으므로 $\Phi(\mathrm{E}_8)$은 기약이고 $\mathrm{E}_8$형이다.

**(2)와 (3)** $D_7 = \{x \in \mathbb{R}^8 : x_1 + x_2 = 0\}$, $D_6 = \{x \in D_7 : x_2 = x_3\}$이라 하자. $\alpha_1, \dots, \alpha_7$은 $D_7$에, $\alpha_1, \dots, \alpha_6$은 $D_6$에 속한다. $\alpha_1$의 앞의 세 좌표는 $\tfrac{1}{2}, -\tfrac{1}{2}, -\tfrac{1}{2}$이고, $2 \le i \le 6$인 $\alpha_i$의 앞의 세 좌표는 $0$이며, $\alpha_7 = e_3 - e_4$이기 때문이다. $e_1 \notin D_7$이고 $e_3 \in D_7$, $e_3 \notin D_6$이므로 [[dimension-of-subspace|부분공간의 차원]]의 (5)에 의해 $\dim D_7 \le 7$, $\dim D_6 \le 6$이다. 일차독립인 벡터가 그만큼 있으므로 $\alpha_1, \dots, \alpha_7$은 $D_7$을, $\alpha_1, \dots, \alpha_6$은 $D_6$을 생성한다. $\Phi(\mathrm{E}_7) = \Phi(\mathrm{E}_8) \cap D_7$이고 $\Phi(\mathrm{E}_6) = \Phi(\mathrm{E}_8) \cap D_6$이므로, [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 (5)에 의해 이들은 근계이고 적은 열은 번호 붙인 밑이며, 딘킨 도형은 $\mathrm{E}_8$의 도형의 $\{1, \dots, 7\}$, $\{1, \dots, 6\}$ 위의 부분도형, 곧 표의 $\mathrm{E}_7$과 $\mathrm{E}_6$이다. 두 도형은 연결되어 있으므로 두 근계는 기약이다.

개수를 세자. $\Phi(\mathrm{E}_7)$에서 좌표가 정수인 것은 $\pm(e_1 - e_2)$ $2$개와 $3 \le i < j \le 8$인 $\pm e_i \pm e_j$ $15 \cdot 4 = 60$개이다. 좌표가 반정수이면 $x_1$과 $x_2$ 가운데 하나만 음수이므로 나머지 여섯 좌표에서 음수가 홀수 개이고, $2 \cdot 2^5 = 64$개이다. 합은 $126$이다. $\Phi(\mathrm{E}_6)$에서는 $x_1 = -x_2 = -x_3$이다. 좌표가 정수이고 $x_1 \ne 0$이면 길이의 제곱이 $3$ 이상이므로 $x_1 = x_2 = x_3 = 0$이고, $4 \le i < j \le 8$인 $\pm e_i \pm e_j$ $10 \cdot 4 = 40$개이다. 좌표가 반정수이면 $x_1$의 부호마다 나머지 다섯 좌표의 음수의 개수의 홀짝이 정해지므로 $2 \cdot 2^4 = 32$개이다. 합은 $72$이다.

**(4)** $Q$를 좌표가 모두 정수이거나 모두 정수에 $\tfrac{1}{2}$을 더한 수인 $x \in \mathbb{R}^4$ 전체의 집합이라 하자. $Q$는 덧셈과 뺄셈으로 닫혀 있다. $\Phi(\mathrm{F}_4) = \{x \in Q : \langle x, x \rangle \in \{1, 2\}\}$임을 보인다. 좌표가 정수이면 $\langle x, x \rangle = 1$인 것은 $\pm e_i$, $2$인 것은 $\pm e_i \pm e_j$이다. 좌표가 반정수이면 $x = \tfrac{1}{2}b$이고 $b$의 좌표는 홀수이다. 홀수의 제곱은 $8$로 나눈 나머지가 $1$이므로 $4\langle x, x \rangle$를 $8$로 나눈 나머지는 $4$이다. 따라서 $\langle x, x \rangle \ne 2$이고, $\langle x, x \rangle = 1$이면 $b$의 좌표는 모두 $\pm 1$이다. 개수는 $8$, $6 \cdot 4 = 24$, $2^4 = 16$이고 합은 $48$이다.

$\alpha, \beta \in \Phi(\mathrm{F}_4)$라 하자. $\langle \alpha, \alpha \rangle = 2$이면 $\alpha = \pm e_i \pm e_j$이고 $n(\beta, \alpha) = \pm\beta_i \pm \beta_j$이다. $\beta_i$와 $\beta_j$는 모두 정수이거나 모두 반정수이므로 이 값은 정수이다. $\langle \alpha, \alpha \rangle = 1$이면 $n(\beta, \alpha) = 2\langle \beta, \alpha \rangle$이다. $\alpha$나 $\beta$의 좌표가 모두 정수이면 $2\langle \beta, \alpha \rangle$는 정수이고, 둘 다 반정수이면 $\alpha$와 $\beta$의 좌표가 $\pm\tfrac{1}{2}$이므로 $\langle \beta, \alpha \rangle$는 $\pm\tfrac{1}{4}$ 네 개의 합이다. $\pm 1$ 네 개의 합은 짝수이므로 $2\langle \beta, \alpha \rangle$는 정수이다. $\alpha$와 $c\alpha$가 모두 근이면 $0$이 아닌 좌표의 개수가 같으므로 같은 꼴이고 길이가 같아 $c^2 = 1$이다. $e_1, \dots, e_4$가 원소이므로 $\Phi(\mathrm{F}_4)$는 $\mathbb{R}^4$를 생성한다. (가)에 의해 근계이다.

적은 네 벡터를 $\alpha_1, \dots, \alpha_4$라 하자. $\alpha_1, \alpha_2, \alpha_3$은 좌표 $2, 3, 4$에서 본 $\Phi(\mathrm{B}_3)$의 밑이므로 일차독립이고, $2 \le i \le 4$인 $e_i$와 $2 \le i < j \le 4$인 $e_i - e_j$, $e_i + e_j$는 이들의 $0$ 이상인 정수 계수 일차결합이다. $\alpha_4$만 첫째 좌표가 $0$이 아니므로 네 벡터는 일차독립이다. 첫째 좌표가 $\tfrac{1}{2}$인 근 $x$에서 $x - \alpha_4$는 $x_i = \tfrac{1}{2}$인 $2 \le i \le 4$에 대한 $e_i$의 합이다. $e_1$은 $\tfrac{1}{2}(e_1 + e_2 + e_3 + e_4)$와 $\alpha_4$의 합이다. $e_1 + e_j$($j \ge 2$)는 $e_1$과 $e_j$의 합이고, $e_1 - e_j$는 첫째 좌표가 $\tfrac{1}{2}$, $j$번째 좌표가 $-\tfrac{1}{2}$이고 나머지 두 좌표의 부호가 반대인 두 근의 합이다. 따라서 첫째 좌표가 양수인 근은 모두 $0$ 이상인 정수 계수 일차결합이고, (1)에서와 같이 이 열은 밑이다.

$\langle \alpha_1, \alpha_2 \rangle = -1$, $\langle \alpha_2, \alpha_3 \rangle = -1$, $\langle \alpha_3, \alpha_4 \rangle = -\tfrac{1}{2}$이고, $\langle \alpha_1, \alpha_3 \rangle$, $\langle \alpha_1, \alpha_4 \rangle$, $\langle \alpha_2, \alpha_4 \rangle$는 $0$이다. 길이의 제곱은 차례로 $2, 2, 1, 1$이다. 따라서 변 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$의 겹수는
$$
\frac{4 \cdot 1}{2 \cdot 2} = 1, \quad \frac{4 \cdot 1}{2 \cdot 1} = 2, \quad \frac{4 \cdot \frac{1}{4}}{1 \cdot 1} = 1
$$
이고 $\alpha_2$가 $\alpha_3$보다 길므로 도형은 표의 $\mathrm{F}_4$이다. 연결되어 있으므로 기약이다.

**(5)** $Q$를 $H$에 속하는 정수벡터 전체의 집합이라 하자. $Q$는 덧셈과 뺄셈으로 닫혀 있다. $x \in Q$이고 $\langle x, x \rangle = 2$이면 두 좌표가 $\pm 1$, 하나가 $0$이고 합이 $0$이므로 $x = e_i - e_j$이다. $\langle x, x \rangle = 6$이면 세 제곱수의 합이 $6$이므로 제곱은 $4, 1, 1$이고, 합이 $0$이므로 $x = \pm(3e_i - e_1 - e_2 - e_3)$이다. 거꾸로 이 벡터들은 $Q$에 속하고 길이의 제곱이 $2$나 $6$이다. 따라서 $\Phi(\mathrm{G}_2) = \{x \in Q : \langle x, x \rangle \in \{2, 6\}\}$이고 원소는 $12$개이다.

$\beta \in \Phi(\mathrm{G}_2)$라 하자. $\langle \alpha, \alpha \rangle = 2$이면 $n(\beta, \alpha) = \langle \beta, \alpha \rangle$는 정수이다. $\alpha = \pm(3e_i - e_1 - e_2 - e_3)$이면 $\beta$의 좌표의 합이 $0$이므로 $\langle \beta, \alpha \rangle = \pm 3\beta_i$이고 $n(\beta, \alpha) = \pm\beta_i$는 정수이다. $\alpha$와 $c\alpha$가 모두 근이면 $0$이 아닌 좌표의 개수가 같으므로 길이가 같고 $c^2 = 1$이다. $\Phi(\mathrm{G}_2)$는 $\Phi(\mathrm{A}_2)$를 포함하므로 고전형 근계의 (1)에 의해 $H$를 생성한다. (가)에 의해 근계이다.

$\alpha_1 = -2e_1 + e_2 + e_3$, $\alpha_2 = e_1 - e_2$는 셋째 좌표를 보면 일차독립이다. 다음 여섯 벡터와 그 부호를 바꾼 것이 $\Phi(\mathrm{G}_2)$ 전체이다.
$$
\begin{aligned}
&\alpha_1, \quad \alpha_2, \\
&\alpha_1 + \alpha_2 = -e_1 + e_3, \\
&\alpha_1 + 2\alpha_2 = -e_2 + e_3, \\
&\alpha_1 + 3\alpha_2 = e_1 - 2e_2 + e_3, \\
&2\alpha_1 + 3\alpha_2 = -e_1 - e_2 + 2e_3
\end{aligned}
$$
따라서 $\alpha_1, \alpha_2$는 번호 붙인 밑이다. $\langle \alpha_1, \alpha_2 \rangle = -3$이고 길이의 제곱은 $6$, $2$이므로 겹수는 $\tfrac{4 \cdot 9}{6 \cdot 2} = 3$이고 $\alpha_1$이 길다. 도형은 표의 $\mathrm{G}_2$이고 연결되어 있으므로 기약이다.

**(6)** (i) $\mathrm{A}$, $\mathrm{B}$, $\mathrm{C}$, $\mathrm{D}$ 계열은 고전형 근계의 (3)의 (i)이고, 나머지는 (1)–(5)이다. 둘째 문장과 셋째 문장은 [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]]의 (1)과 (2)이다.

(ii) (i)에 의해 $j$마다 $\mathrm{X}^{(j)}$형 근계 $\Psi_j$가 $\mathbb{R}^{N_j}$의 부분공간 $F_j$ 안에 있다. $N = N_1 + \cdots + N_r$로 두고 $\mathbb{R}^N$의 좌표를 차례로 $N_1, \dots, N_r$개씩 나눈 뒤, $\Psi_j$와 $F_j$를 $j$번째 조각에만 좌표가 있는 벡터로 옮긴 것을 $\Phi_j$, $E_j$라 하자. 서로 다른 $j$의 $E_j$는 직교하고, 좌표를 옮기는 사상은 내적을 보존하므로 $\Phi_j$는 $E_j$ 안의 $\mathrm{X}^{(j)}$형 근계이다. [[root-system|근계]]의 (6)의 (i)을 거듭 쓰면 $\Phi = \Phi_1 \cup \cdots \cup \Phi_r$은 $E_1 + \cdots + E_r$ 안의 근계이다. $\Phi_j$들은 서로 직교하는 기약 근계이고 합집합이 $\Phi$이므로 [[irreducible-root-system|기약 근계와 가장 높은 근]]의 (2)에 의해 $\Phi$의 기약 성분이다.

$\varphi$가 $\Phi$에서 $\Phi'$으로의 동형사상이면 같은 항목의 (6)에 의해 $\varphi$는 기약 성분을 기약 성분으로 보낸다. $\varphi^{-1}$도 그러하므로 이것은 기약 성분 사이의 전단사이고, 성분과 그 상은 $\varphi$를 제한한 동형사상으로 동형이므로 형이 같다. 거꾸로 기약 성분 $\Phi_1, \dots, \Phi_r$과 $\Phi'_1, \dots, \Phi'_r$을 $\Phi_j$와 $\Phi'_j$의 형이 같도록 늘어놓았다고 하자. 카르탕 행렬과 딘킨 도형의 (6)과 (5)에 의해 $\Phi$의 딘킨 도형의 연결 성분 위의 부분도형은 $\Phi_1, \dots, \Phi_r$의 딘킨 도형과 동형이고, $\Phi'$에서도 그렇다. 서로 다른 연결 성분 사이에는 변이 없으므로, $j$마다 정한 부분도형의 동형사상을 모으면 두 딘킨 도형의 동형사상이 된다. [[cartan-matrix-determines-the-root-system|카르탕 행렬은 근계를 정한다]]의 (3)에 의해 $\Phi$와 $\Phi'$은 동형이다.

**(7)** 적은 벡터를 $\theta$라 하자. $\theta$는 (1)–(5)의 목록에 있는 근이고, 적은 계수로 만든 일차결합이 $\theta$라는 것은 좌표로 셈하면 된다. 예를 들어 $\mathrm{E}_8$에서 $2\alpha_1 + 3\alpha_2 + 4\alpha_3$은
$$
e_1 - e_2 - \cdots - e_6 + 6e_7
$$
이고, 여기에 $6\alpha_4 + 5\alpha_5 + 4\alpha_6 + 3\alpha_7 + 2\alpha_8$을 더하면 $e_1 + e_2$이다. $\mathrm{E}_7$에서 $2\alpha_1 + 2\alpha_2 + 3\alpha_3$은 $e_1 - e_2 - \cdots - e_6 + 4e_7$이고, 여기에 $4\alpha_4 + 3\alpha_5 + 2\alpha_6 + \alpha_7$을 더하면 $e_1 - e_2$이다. 계수가 모두 양수이므로 $\theta$는 양근이다.

$\theta$와 단순근의 내적은 모두 $0$ 이상이다. $\mathrm{E}_8$에서는 $\alpha_8$과의 내적이 $1$, $\mathrm{E}_7$에서는 $\alpha_1$과의 내적이 $1$, $\mathrm{E}_6$에서는 $\alpha_2$와의 내적이 $1$, $\mathrm{F}_4$에서는 $\alpha_1$과의 내적이 $1$, $\mathrm{G}_2$에서는 $\alpha_1$과의 내적이 $3$이고 나머지는 모두 $0$이다. 따라서 $\alpha$가 단순근이면 $\langle \theta + \alpha, \theta + \alpha \rangle \ge \langle \theta, \theta \rangle + \langle \alpha, \alpha \rangle > \langle \theta, \theta \rangle$이다. $\langle \theta, \theta \rangle$는 각 근계에서 근의 길이의 제곱 가운데 가장 크므로 $\theta + \alpha$는 근이 아니다. 기약 근계와 가장 높은 근의 (5)에 의해 $\theta$는 가장 높은 근이다.
:::

## 예시와 반례

:::example[E₈ 의 근 하나를 단순근으로 쓰기]
$h = \tfrac{1}{2}(e_1 + \cdots + e_8)$은 음수인 좌표가 없으므로 $\Phi(\mathrm{E}_8)$의 근입니다. 증명의 방법대로 $\alpha_1$을 빼면
$$
\begin{aligned}
h - \alpha_1 &= e_2 + e_3 + \cdots + e_7 \\
&= (e_2 + e_3) + (e_4 + e_5) \\
&\quad + (e_6 + e_7)
\end{aligned}
$$
이고 괄호 안은 모두 양근입니다. 끝까지 풀면 계수는 번호 순서로 $(1, 3, 3, 5, 4, 3, 2, 1)$입니다.
:::

:::example[계수가 2 인 두 성분]
$\mathbb{R}^4$에서 $\{\pm e_1 \pm e_2, \pm e_1, \pm e_2\}$와 $\{\pm e_3, \pm e_4\}$를 합친 집합은 근계입니다. 기약 성분은 $\mathrm{B}_2$형 하나와 $\mathrm{A}_1$형 둘이므로 $\mathrm{B}_2 \times \mathrm{A}_1 \times \mathrm{A}_1$형입니다. $\{\pm e_3, \pm e_4\}$를 $\{\pm 7e_3, \pm e_4\}$로 바꾸어도 형의 열이 같으므로 동형입니다.
:::

:::counterexample[합이 짝수라는 조건을 빼면]
$Q_8$에서 좌표의 합에 관한 조건을 빼고 길이의 제곱이 $2$인 벡터를 모으면 $\pm e_i \pm e_j$ $112$개와 $\tfrac{1}{2}(\pm e_1 \pm \cdots \pm e_8)$ $256$개가 됩니다. 이 집합은 근계가 아닙니다. $\alpha = \tfrac{1}{2}(e_1 + \cdots + e_8)$과 $\beta = \alpha - e_1$에서 $n(\beta, \alpha) = \langle \beta, \alpha \rangle = \tfrac{7}{4} - \tfrac{1}{4} = \tfrac{3}{2}$이 정수가 아닙니다.
:::

:::counterexample[다른 차원에서 같은 방법으로]
좌표가 모두 $\pm\tfrac{1}{2}$인 벡터를 $\mathbb{R}^5$에서 $\pm e_i \pm e_j$와 합치면 근계가 되지 않습니다. $\alpha = \tfrac{1}{2}(e_1 + \cdots + e_5)$의 길이의 제곱은 $\tfrac{5}{4}$이고 $\beta = e_1 + e_2$와의 내적은 $1$이므로 $n(\beta, \alpha) = \tfrac{8}{5}$입니다. 반 칸 밀린 벡터의 길이가 맞아야 합니다.
:::

## 확인 질문

:::check[E₈ 의 근 가운데 e₁ 과 수직인 것은 몇 개이고 어떤 근계를 이룰까요?]
첫째 좌표가 $0$인 근은 $2 \le i < j \le 8$인 $\pm e_i \pm e_j$로 $21 \cdot 4 = 84$개입니다. $\Phi(\mathrm{D}_7)$을 좌표 $2, \dots, 8$에 놓은 것이므로 $\mathrm{D}_7$형입니다. 딘킨 도형에서는 꼭짓점 $1$을 떼어 낸 것과 같습니다.
:::

:::check[계수가 8 인 기약 근계는 동형을 빼고 몇 가지일까요?]
$\mathrm{A}_8$, $\mathrm{B}_8$, $\mathrm{C}_8$, $\mathrm{D}_8$, $\mathrm{E}_8$형의 다섯 가지입니다. (6)의 (i)에 의해 다섯 가지가 모두 실제로 있고 서로 동형이 아닙니다. 기약이 아닌 것까지 세면 훨씬 많습니다. 예를 들어 $\mathrm{E}_7 \times \mathrm{A}_1$형과 $\mathrm{F}_4 \times \mathrm{F}_4$형도 계수가 $8$입니다.
:::
