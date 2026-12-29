---
title: 일반화 등차수열
title_en: Generalized Arithmetic Progressions
aliases: [다차원 등차수열, 겹침 없는 일반화 등차수열, generalized arithmetic progression, generalised arithmetic progression, proper progression, GAP, multidimensional progression]
kind: definition
field: combinatorics
msc: ["11B25", "11B13", "11P70"]
level: undergrad
summary: 시작점에서 출발해 공차 여러 개를 각각 정해진 횟수까지 더해 얻는 원소 전체의 집합을 일반화 등차수열이라 하고, 공차의 개수를 차원이라 한다. 지표가 다르면 원소도 다를 때 겹침 없다고 한다. 자기 자신과 더한 집합의 크기는 원래 크기에 2 를 차원만큼 거듭 곱한 수 이하이다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, image-of-finite-set, finite-direct-product, double-counting, mathematical-induction, group, group-homomorphism, number-groups, integers-modulo-n, power-in-a-group, finite-sums-in-a-ring, finite-product-of-reals, power-of-a-real-number, sumset, freiman-homomorphism]
sources:
  - ref: green-ruzsa-freiman-theorem
    loc: "1. Introduction, 등차수열과 proper 의 정의, |P + P| 의 어림, p. 1; 2-동형이 proper 인 등차수열을 보존한다는 언급, p. 2"
    checked: original
    note: "출처는 0 ≤ l_i < L_i 인 정수 l_i 로 progression 을 정의하고 그 합이 모두 서로 다를 때 proper 라 하며, 이때 원소의 개수가 길이의 곱과 같다고 적는다. 이 항목의 정의와 같은 조건이고, 개수에 관한 말은 (1)에 해당한다. (2)의 (iii)은 1쪽에서 겹침 없는 등차수열에 담긴 집합에 관해 적은 어림에 해당한다. 이 항목은 겹침이 있어도 되는 꼴로 증명한다. 2쪽은 proper coset progression 이 2-동형으로 옮겨진다는 것의 확인을 독자에게 맡기는데, (5)는 부분군이 없는 경우에 해당한다."
  - ref: green-finite-field-models
    loc: "10. Freiman's Theorem, Theorem 10.7 뒤의 Remark, p. 22"
    checked: original
    note: "Green 은 일반화 등차수열을 끝값까지 허락하는 0 ≤ λ_i ≤ L_i 로 적는다. 이 항목의 길이 L_i 와 1 만큼 차이가 난다."
  - ref: sanders-structure-of-set-addition
    loc: "12.7절의 끝, p. 32"
    checked: original
    note: "계수의 절댓값이 L_i 이하인 정수를 쓰는 꼴로 generalised arithmetic progression 을 정하고, 계수의 열에서 원소로 가는 함수가 단사인지를 proper 인지로 묻는다. (6)의 대칭인 꼴을 시작점만큼 옮긴 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 [[group|아벨군]]이라 하자. 정수배 $l \cdot v$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이고, $G = \mathbb{Z}$이면 보통의 곱이다. 덧셈집합은 [[sumset|덧셈집합]], 길이 $0$인 열의 합과 곱은 [[finite-sums-in-a-ring|환의 유한 합]]과 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. 빈 합은 $0$이고 빈 곱은 $1$이다.

**정의.** $d \ge 0$이 정수이고 $x_0 \in G$이며 $v_1, \dots, v_d$가 $G$의 원소의 열, $L_1, \dots, L_d$가 자연수의 열이라 하자. $I$를 모든 $i$에서 $0 \le l_i < L_i$인 정수의 열 $(l_1, \dots, l_d)$ 전체의 집합이라 할 때
$$
\begin{aligned}
P = \{&x_0 + l_1 \cdot v_1 + \cdots + l_d \cdot v_d : \\
&(l_1, \dots, l_d) \in I\}
\end{aligned}
$$
를 시작점 $x_0$, 공차 $v_1, \dots, v_d$, 길이 $L_1, \dots, L_d$인 **일반화 등차수열**(generalized arithmetic progression)이라 하고, $d$를 그 **차원**(dimension)이라 한다. $(l_1, \dots, l_d)$에 $x_0 + l_1 \cdot v_1 + \cdots + l_d \cdot v_d$를 대응시키는 함수 $I \to G$가 [[injective-surjective-bijective|단사]]이면 $P$는 **겹침 없다**(proper)고 한다.

시작점, 공차, 길이, 차원과 겹침 없다는 성질은 집합 $P$가 아니라 $P$를 적는 데 쓴 자료의 것이다. 같은 집합을 다른 자료로 적을 수 있으므로, 일반화 등차수열이라 하면 언제나 자료를 함께 준 것으로 본다. 이 차원은 벡터공간의 차원이 아니다.

다음이 성립한다. 아래에서 $P$는 위의 자료로 적은 일반화 등차수열이다.

1. (크기) $P$는 유한집합이고 $1 \le |P| \le L_1 L_2 \cdots L_d$이다. $|P| = L_1 L_2 \cdots L_d$인 것은 정확히 $P$가 겹침 없을 때이다. $d = 0$이면 $P = \{x_0\}$이고 겹침 없다.
2. (더하기와 빼기)
   - (i) $P + P$는 시작점이 $x_0 + x_0$, 공차가 $v_1, \dots, v_d$, 길이가 $2L_1 - 1, \dots, 2L_d - 1$인 일반화 등차수열이다.
   - (ii) $P + (-P)$는 시작점이 $-\sum_{i=1}^{d} (L_i - 1) \cdot v_i$이고 공차와 길이가 (i)과 같은 일반화 등차수열이다.
   - (iii) $P + P$와 $P + (-P)$는 각각 $P$의 평행이동 $2^d$개 이하의 합집합에 포함된다. 따라서 $|P + P|$와 $|P + (-P)|$는 모두 $2^d|P|$ 이하이다. $P$가 겹침이 있어도 그렇다.
3. (두 개를 더하기) $P'$이 $G$의 차원 $d'$인 일반화 등차수열이면 $P + P'$은 차원 $d + d'$인 일반화 등차수열이다. 그 시작점은 두 시작점의 합이고, 공차의 열과 길이의 열은 각각 $P$의 것 뒤에 $P'$의 것을 이어 붙인 열이다.
4. (유한집합을 담기) $T = \{t_1, \dots, t_n\} \subseteq G$이고 $t_1, \dots, t_n$이 서로 다르면($n \ge 0$), 시작점이 $0$, 공차가 $t_1, \dots, t_n$이고 길이가 모두 $2$인 일반화 등차수열은 $T$를 포함한다.
5. (프라이만 준동형으로 옮기기) $G'$이 덧셈 표기로 쓰는 아벨군이고 $\varphi : P \to G'$이 [[freiman-homomorphism|프라이만 2-준동형]]이라 하자. $L_i \ge 2$이면 $w_i = \varphi(x_0 + v_i) - \varphi(x_0)$, $L_i = 1$이면 $w_i = 0$으로 둔다. 그러면 모든 $(l_1, \dots, l_d) \in I$에서
   $$
   \begin{aligned}
   &\varphi(x_0 + l_1 \cdot v_1 + \cdots + l_d \cdot v_d) \\
   &\quad = \varphi(x_0) + l_1 \cdot w_1 + \cdots + l_d \cdot w_d
   \end{aligned}
   $$
   이다. 따라서 $\varphi(P)$는 시작점이 $\varphi(x_0)$, 공차가 $w_1, \dots, w_d$, 길이가 $L_1, \dots, L_d$인 일반화 등차수열이다. $P$가 겹침 없고 $\varphi$가 단사이면, 특히 $\varphi$가 $2$-동형이면 $\varphi(P)$도 이 자료로 겹침 없다.
6. (대칭인 꼴) $M_1, \dots, M_d$가 $0$ 이상인 정수의 열이면, 모든 $i$에서 $|l_i| \le M_i$인 정수 $l_1, \dots, l_d$에 대한 $l_1 \cdot v_1 + \cdots + l_d \cdot v_d$ 전체의 집합은 시작점이 $-\sum_{i=1}^{d} M_i \cdot v_i$, 공차가 $v_1, \dots, v_d$, 길이가 $2M_1 + 1, \dots, 2M_d + 1$인 일반화 등차수열이다. 이것이 겹침 없는 것은 정확히 서로 다른 두 열 $(l_1, \dots, l_d)$가 언제나 서로 다른 원소를 줄 때이다.
7. (차원 늘리기) $P$의 자료에 공차 $0$과 길이 $1$을 덧붙이면 차원이 $d + 1$이고 집합과 길이의 곱이 같은 일반화 등차수열이 된다. 이것이 겹침 없는 것은 정확히 $P$가 겹침 없을 때이다.
:::

:::english
Let $G$ be an abelian group written additively. The multiple $l \cdot v$ is as in (4) of the entry on powers in a group; when $G = \mathbb{Z}$ it is the usual product. Sumsets are as in the entry on sumsets, and the sum and the product of a sequence of length $0$ are as in the entries on finite sums in a ring and on finite products of reals: the empty sum is $0$ and the empty product is $1$.

**Definition.** Let $d \ge 0$ be an integer, $x_0 \in G$, let $v_1, \dots, v_d$ be a sequence of elements of $G$ and $L_1, \dots, L_d$ a sequence of positive integers. Let $I$ be the set of all sequences $(l_1, \dots, l_d)$ of integers with $0 \le l_i < L_i$ for all $i$. The set
$$
\begin{aligned}
P = \{&x_0 + l_1 \cdot v_1 + \cdots + l_d \cdot v_d : \\
&(l_1, \dots, l_d) \in I\}
\end{aligned}
$$
is called the **generalized arithmetic progression** with base point $x_0$, steps $v_1, \dots, v_d$ and lengths $L_1, \dots, L_d$, and $d$ is called its **dimension**. If the function $I \to G$ taking $(l_1, \dots, l_d)$ to $x_0 + l_1 \cdot v_1 + \cdots + l_d \cdot v_d$ is injective, then $P$ is called **proper**.

The base point, steps, lengths, dimension and properness belong not to the set $P$ but to the data used to write it. Since the same set can be written with different data, a generalized arithmetic progression is always taken together with its data. This dimension is not the dimension of a vector space.

The following hold, where $P$ is the generalized arithmetic progression with the data above.

1. (Size) $P$ is finite and $1 \le |P| \le L_1 L_2 \cdots L_d$. One has $|P| = L_1 L_2 \cdots L_d$ exactly when $P$ is proper. If $d = 0$, then $P = \{x_0\}$ and $P$ is proper.
2. (Addition and subtraction)
   - (i) $P + P$ is the generalized arithmetic progression with base point $x_0 + x_0$, steps $v_1, \dots, v_d$ and lengths $2L_1 - 1, \dots, 2L_d - 1$.
   - (ii) $P + (-P)$ is the generalized arithmetic progression with base point $-\sum_{i=1}^{d} (L_i - 1) \cdot v_i$ and the same steps and lengths as in (i).
   - (iii) Each of $P + P$ and $P + (-P)$ is contained in a union of at most $2^d$ translates of $P$. Hence $|P + P|$ and $|P + (-P)|$ are both at most $2^d|P|$, even if $P$ is not proper.
3. (Adding two progressions) If $P'$ is a generalized arithmetic progression in $G$ of dimension $d'$, then $P + P'$ is a generalized arithmetic progression of dimension $d + d'$. Its base point is the sum of the two base points, and its sequences of steps and of lengths are those of $P$ followed by those of $P'$.
4. (Containing a finite set) If $T = \{t_1, \dots, t_n\} \subseteq G$ with $t_1, \dots, t_n$ distinct ($n \ge 0$), then the generalized arithmetic progression with base point $0$, steps $t_1, \dots, t_n$ and all lengths equal to $2$ contains $T$.
5. (Transport by Freiman homomorphisms) Let $G'$ be an abelian group written additively and let $\varphi : P \to G'$ be a Freiman $2$-homomorphism. Put $w_i = \varphi(x_0 + v_i) - \varphi(x_0)$ if $L_i \ge 2$ and $w_i = 0$ if $L_i = 1$. Then
   $$
   \begin{aligned}
   &\varphi(x_0 + l_1 \cdot v_1 + \cdots + l_d \cdot v_d) \\
   &\quad = \varphi(x_0) + l_1 \cdot w_1 + \cdots + l_d \cdot w_d
   \end{aligned}
   $$
   for all $(l_1, \dots, l_d) \in I$. Hence $\varphi(P)$ is the generalized arithmetic progression with base point $\varphi(x_0)$, steps $w_1, \dots, w_d$ and lengths $L_1, \dots, L_d$. If $P$ is proper and $\varphi$ is injective, in particular if $\varphi$ is a $2$-isomorphism, then $\varphi(P)$ is proper with these data.
6. (Symmetric form) If $M_1, \dots, M_d$ is a sequence of nonnegative integers, then the set of all $l_1 \cdot v_1 + \cdots + l_d \cdot v_d$ with integers $l_1, \dots, l_d$ satisfying $|l_i| \le M_i$ for all $i$ is the generalized arithmetic progression with base point $-\sum_{i=1}^{d} M_i \cdot v_i$, steps $v_1, \dots, v_d$ and lengths $2M_1 + 1, \dots, 2M_d + 1$. It is proper exactly when different sequences $(l_1, \dots, l_d)$ always give different elements.
7. (Raising the dimension) Adding the step $0$ and the length $1$ to the data of $P$ gives a generalized arithmetic progression of dimension $d + 1$ with the same set and the same product of lengths. It is proper exactly when $P$ is proper.
:::

## 직관

등차수열은 한 방향으로 같은 걸음을 되풀이한 자취입니다. 걸음의 방향을 $d$개로 늘리면 $d$차원 상자 모양의 격자를 얻습니다. 일반화 등차수열은 그 상자를 군 $G$ 안으로 눌러 넣은 그림자입니다. 정수 안에서도 공차 $1$과 $10$을 함께 쓰면 $3 \times 4$ 칸의 상자를 넣을 수 있습니다.

상자를 두 배로 늘리면 변마다 길이가 두 배가 되고, 늘린 상자는 원래 상자 $2^d$개로 덮입니다. (2)의 (iii)이 이것입니다. 차원 $d$가 작으면 $P + P$는 $P$보다 상수배만 크므로, 일반화 등차수열은 덧셈집합이 작은 집합의 대표적인 보기입니다. 정수에는 유한한 부분군이 $\{0\}$뿐이지만, 원소가 많은 유한한 일반화 등차수열은 얼마든지 있습니다.

눌러 넣을 때 상자의 서로 다른 칸이 같은 점에 겹칠 수 있습니다. 겹치지 않으면 겹침 없다고 하고, 그때만 원소의 개수가 길이의 곱과 정확히 같습니다. 겹침이 있는지는 집합이 아니라 상자를 눌러 넣는 방법의 성질입니다.

## 성질의 증명

:::idea
모든 계산은 지표 $(l_1, \dots, l_d)$에서 합니다. 지표를 더하거나 빼면 자리마다 구간의 덧셈이 되고, (5)는 지표의 합에 대한 귀납법으로 보입니다.
:::

:::hint
$0 \le m \le 2L - 2$인 정수 $m$은 $0$ 이상 $L - 1$ 이하인 두 정수의 합입니다.
:::

:::hint
(5)에서 $l_j \ge 1$이면 $y = x_0 + \sum l_i \cdot v_i$에 대하여 $y + x_0 = (y - v_j) + (x_0 + v_j)$입니다. 네 점이 모두 $P$에 속합니다.
:::

:::proof
$(l_1, \dots, l_d) \in I$에 $x_0 + l_1 \cdot v_1 + \cdots + l_d \cdot v_d$를 대응시키는 함수를 $\theta : I \to G$라 하자. $P = \theta(I)$이다.

**(1)** $I$는 원소가 $L_1 L_2 \cdots L_d$개인 유한집합이다([[double-counting|두 가지로 세기]]의 (4)를 되풀이해 쓴다. $d = 0$이면 $I$의 원소는 빈 열 하나이다). $(0, \dots, 0) \in I$이므로 $P \ne \emptyset$이다. [[image-of-finite-set|유한집합의 상]]의 (1), (2)에 의해 $|P| \le |I|$이고, 등호는 정확히 $\theta$가 단사일 때 성립한다.

**(2)** (i) $L$이 자연수일 때 $0$ 이상 $L - 1$ 이하인 두 정수의 합은 $0$ 이상 $2L - 2$ 이하이다. 거꾸로 $0 \le m \le 2L - 2$이면 $m$과 $L - 1$ 가운데 크지 않은 것을 $l$이라 할 때 $0 \le l \le L - 1$이고 $0 \le m - l \le L - 1$이다. 따라서 $P + P$의 원소는 정확히 $x_0 + x_0 + \sum m_i \cdot v_i$ ($0 \le m_i < 2L_i - 1$) 꼴의 원소이다.

(ii) $0$ 이상 $L - 1$ 이하인 두 정수의 차는 절댓값이 $L - 1$ 이하이다. 거꾸로 $|m| \le L - 1$이면 $m \ge 0$일 때 $m = m - 0$이고 $m < 0$일 때 $m = 0 - (-m)$이다. 따라서 $P + (-P)$의 원소는 정확히 $|m_i| \le L_i - 1$인 정수 $m_i$에 대한 $\sum m_i \cdot v_i$이다. $m_i = -(L_i - 1) + l_i$로 쓰면 $0 \le l_i < 2L_i - 1$이다.

(iii) $0 \le m \le 2L - 2$이면 $m = l + \varepsilon(L - 1)$이고 $0 \le l \le L - 1$, $\varepsilon \in \{0, 1\}$인 정수 $l$, $\varepsilon$이 있다. $m \le L - 1$이면 $\varepsilon = 0$, $m > L - 1$이면 $\varepsilon = 1$로 두면 된다. (i)의 원소에 자리마다 이것을 쓰면 $P + P$의 모든 원소는
$$
x_0 + \sum_{i=1}^{d} \varepsilon_i(L_i - 1) \cdot v_i + p
$$
꼴이다. 여기서 $p \in P$이고 $\varepsilon_i \in \{0, 1\}$이다. 곧 $P + P$는 $(\varepsilon_1, \dots, \varepsilon_d)$로 정해지는 $P$의 평행이동 $2^d$개의 합집합에 포함된다. (ii)에 의해 $P + (-P)$는 $P + P$를 평행이동한 것이므로 이것도 그렇다. 평행이동은 크기를 바꾸지 않으므로(덧셈집합의 (3)의 (iii)) 두 집합의 크기는 $2^d|P|$ 이하이다.

**(3)** $P$의 원소와 $P'$의 원소의 합은 두 시작점의 합에 두 지표를 이어 붙인 열로 계산한 합을 더한 것이고, 이어 붙인 자료의 지표는 모두 이렇게 얻는다.

**(4)** $t_j$는 $l_j = 1$이고 다른 $l_i$가 모두 $0$인 지표에서 얻는다.

**(5)** $n = l_1 + \cdots + l_d$에 대한 [[mathematical-induction|귀납법]]으로 식을 보인다. $n = 0$이면 모든 $l_i$가 $0$이므로 두 변은 $\varphi(x_0)$이다. $n \ge 1$이라 하고, 합이 $n - 1$인 지표에서 식이 성립한다고 하자. $l_j \ge 1$인 $j$가 있고, $L_j > l_j \ge 1$이므로 $L_j \ge 2$이다. $y = x_0 + \sum l_i \cdot v_i$라 하자. $l_j$를 $l_j - 1$로 바꾼 지표도 $I$에 속하므로 $y - v_j \in P$이고, $x_0 + v_j \in P$이다.
$$
y + x_0 = (y - v_j) + (x_0 + v_j)
$$
이고 $\varphi$가 $2$-준동형이므로 $\varphi(y) = \varphi(y - v_j) + \varphi(x_0 + v_j) - \varphi(x_0) = \varphi(y - v_j) + w_j$이다. 귀납 가정을 $\varphi(y - v_j)$에 쓰면 $y$에 대한 식을 얻는다.

따라서 $\varphi(P)$는 진술에서 말한 일반화 등차수열이고, 그 지표에 원소를 대응시키는 함수는 $\varphi \circ \theta$이다. $\theta$와 $\varphi$가 단사이면 합성도 단사이다. $2$-동형은 단사이다([[freiman-homomorphism|프라이만 준동형]]의 (1)의 (ii)).

**(6)** $l_i = -M_i + l'_i$로 쓰면 $|l_i| \le M_i$인 것은 정확히 $0 \le l'_i < 2M_i + 1$일 때이다. 두 지표 $(l_i)$와 $(l'_i)$는 하나씩 짝지어지므로 겹침 없다는 조건도 진술과 같다.

**(7)** 덧붙인 자리의 지표는 $0$ 하나뿐이고 더하는 원소도 $0$이다. 길이의 곱에는 $1$이 곱해진다.
:::

## 예시와 반례

:::example[두 걸음으로 만든 정수의 집합]
$\mathbb{Z}$에서 시작점 $0$, 공차 $1, 10$, 길이 $3, 4$인 일반화 등차수열은 $\{0, 1, 2, 10, 11, 12, 20, 21, 22, 30, 31, 32\}$입니다. 원소가 $12 = 3 \cdot 4$개이므로 겹침 없습니다. 한 줄짜리 등차수열로 이 집합을 담으려면 $0$부터 $32$까지 $33$개가 필요합니다.
:::

:::example[같은 집합, 다른 자료]
시작점 $0$, 공차 $1, 2$, 길이 $3, 2$로 적으면 $\{0, 1, 2, 3, 4\}$를 얻습니다. 길이의 곱은 $6$인데 원소는 $5$개이므로 이 자료로는 겹침이 있습니다. $2$를 $2 \cdot 1$과 $1 \cdot 2$의 두 가지로 쓸 수 있기 때문입니다. 같은 집합을 시작점 $0$, 공차 $1$, 길이 $5$로 적으면 겹침 없습니다.
:::

:::counterexample[겹침 없는 것을 두 배로 하면 겹칠 수 있다]
시작점 $0$, 공차 $1, 3$, 길이 $3, 2$인 일반화 등차수열은 $P = \{0, 1, 2, 3, 4, 5\}$이고 겹침 없습니다. (2)의 (i)에 의해 $P + P$는 공차 $1, 3$, 길이 $5, 3$으로 적히고 길이의 곱은 $15$입니다. 그러나 $P + P = \{0, 1, \dots, 10\}$의 원소는 $11$개입니다. (2)의 (iii)의 어림 $2^2 \cdot 6 = 24$ 이하이지만, $P + P$의 자료는 겹침이 있습니다.
:::

## 확인 질문

:::check[차원이 $1$인 일반화 등차수열은 무엇인가요?]
$\{x_0, x_0 + v, x_0 + 2 \cdot v, \dots, x_0 + (L - 1) \cdot v\}$, 곧 길이 $L$인 보통의 등차수열입니다. 겹침 없다는 것은 이 $L$개의 원소가 서로 다르다는 뜻입니다. $\mathbb{Z}$에서는 $v \ne 0$이거나 $L = 1$일 때 그렇습니다. $\mathbb{Z}_5$에서 공차가 $[1]$이면 $L \le 5$일 때 그렇습니다.
:::

:::check[아무 유한집합 $A$나 일반화 등차수열에 담을 수 있다면, 이 개념으로 무엇을 말할 수 있나요?]
(4)에 의해 담는 것만으로는 아무 정보가 없습니다. 이때 차원은 $|A|$이고 길이의 곱은 $2^{|A|}$이어서, $|A|$가 크면 $A$에 견주어 지나치게 큽니다. 차원이 작고 길이의 곱이 $|A|$의 상수배인 일반화 등차수열에 담긴다는 것이 뜻있는 정보입니다. 그런 $A$에서는 $|A + A| \le |P + P| \le 2^d|P|$이므로 덧셈집합이 작다는 것이 나옵니다.
:::
