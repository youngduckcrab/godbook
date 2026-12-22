---
title: 산술 위계 정리
title_en: The Arithmetical Hierarchy Theorem
aliases: [위계 정리, 산술 위계는 무너지지 않는다, hierarchy theorem, arithmetical hierarchy theorem, Kleene's hierarchy theorem]
kind: theorem
field: logic-foundations
msc: ["03D55"]
level: undergrad
proof: full
summary: 산술 위계의 단은 모두 다르다. n 이 1 이상이면 Π⁰ₙ-집합이지만 Σ⁰ₙ-집합이 아닌 집합이 있고, 그 여집합은 Σ⁰ₙ-집합이지만 Π⁰ₙ-집합이 아니다. 또 Σ⁰ₙ-집합도 Π⁰ₙ-집합도 아니면서 바로 다음 단의 Δ⁰ₙ₊₁-집합인 것이 있다. 그래서 단을 올릴 때마다 새 집합이 생긴다. 보편 관계에 대각선 논법을 쓴다.
requires: [arithmetical-hierarchy, universal-relations-in-the-arithmetical-hierarchy, pairing-on-nonnegative-integers, halting-problem, closure-of-the-arithmetical-hierarchy, partial-recursive-function, decidable-set-and-relation, first-level-of-the-arithmetical-hierarchy, partial-functions-of-several-variables]
sources:
  - ref: sep-recursive-functions
    loc: "3.6.1절 The arithmetical hierarchy, Theorem 3.10 과 그 뒤의 설명, Theorem 3.11 뒤의 설명과 Figure 3"
    checked: original
    note: "(1)과 (2)는 출처의 Theorem 3.10(출처는 클리니 1943년의 것이라고 적는다)이다. 출처는 증명을 줄거리로만 적는데, 보편 논리식 σ_{2,n}(x, x) 의 부정이 정의하는 집합을 잡아 'standard diagonal argument' 를 쓴다. 이 항목도 같은 대각선 논법을 보편 관계에 쓴다. Δ⁰ₙ 이 Σ⁰ₙ, Π⁰ₙ 의 참부분집합이라는 것은 출처가 Theorem 3.11(포스트 1944년) 뒤에서 거듭 뜀(jump) ∅⁽ⁿ⁾ 으로 얻고, 이 항목은 (4)에서 (1), (2)로 얻는다. (3)의 집합은 대각 집합과 그 여집합을 짝의 왼쪽 성분으로 갈라 한 집합에 담은 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\Sigma^0_n(k)$, $\Pi^0_n(k)$, $\Delta^0_n(k)$와 $\Sigma^0_n$-집합, $\Pi^0_n$-집합, $\Delta^0_n$-집합은 [[arithmetical-hierarchy|산술 위계]]의 것이고, $\mathrm{V}^n_k$는 [[universal-relations-in-the-arithmetical-hierarchy|산술 위계의 보편 관계]]의 것이다. $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이고, 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다. 아래에서 $n \ge 1$은 정수이다.

$D_n = \{x \in \mathbb{Z}_{\ge 0} : \mathrm{V}^n_1(x, x) \text{가 아니다}\}$로 두고, $J_n$을 다음 둘 가운데 하나를 만족하는 수 $x$ 전체의 집합이라 하자.
- $\operatorname{left}(x) = 0$이고 $\operatorname{right}(x) \in D_n$이다.
- $\operatorname{left}(x) \ge 1$이고 $\operatorname{right}(x) \notin D_n$이다.

다음이 성립한다.

1. (대각 집합) $D_n$은 $\Pi^0_n$-집합이고 $\Sigma^0_n$-집합이 아니다.
2. (여집합과 아랫단) $\mathbb{Z}_{\ge 0} - D_n$은 $\Sigma^0_n$-집합이고 $\Pi^0_n$-집합이 아니다. $0 \le m < n$이면 $D_n$과 $\mathbb{Z}_{\ge 0} - D_n$은 둘 다 $\Sigma^0_m$-집합도 $\Pi^0_m$-집합도 아니다.
3. (두 쪽을 함께 벗어나기) $J_n$은 $\Delta^0_{n+1}$-집합이고, $\Sigma^0_n$-집합도 $\Pi^0_n$-집합도 아니다.
4. (단은 모두 다르다) $k \ge 1$이면 $\Sigma^0_n(k)$와 $\Pi^0_n(k)$는 어느 쪽도 다른 쪽의 부분집합이 아니다. 또
   $$
   \begin{gathered}
   \Sigma^0_n(k) \cup \Pi^0_n(k) \subseteq \Delta^0_{n+1}(k), \\
   \Delta^0_{n+1}(k) \subseteq \Sigma^0_{n+1}(k), \\
   \Delta^0_{n+1}(k) \subseteq \Pi^0_{n+1}(k)
   \end{gathered}
   $$
   이고, 이 세 포함에서 왼쪽과 오른쪽은 같지 않다. $n = 0$이면 첫째 포함은 등식이고 나머지 둘은 그대로 성립하며 등식이 아니다.
5. (첫째 단) $D_1 = \mathbb{Z}_{\ge 0} - \mathrm{K}$이다.
:::

:::english
Let $n \ge 1$. Put $D_n = \{x : \mathrm{V}^n_1(x, x) \text{ fails}\}$ and let $J_n$ be the set of all $x$ such that either $\operatorname{left}(x) = 0$ and $\operatorname{right}(x) \in D_n$, or $\operatorname{left}(x) \ge 1$ and $\operatorname{right}(x) \notin D_n$.

1. $D_n$ is a $\Pi^0_n$-set but not a $\Sigma^0_n$-set.
2. The complement of $D_n$ is a $\Sigma^0_n$-set but not a $\Pi^0_n$-set. For $0 \le m < n$, neither $D_n$ nor its complement is a $\Sigma^0_m$-set or a $\Pi^0_m$-set.
3. $J_n$ is a $\Delta^0_{n+1}$-set that is neither a $\Sigma^0_n$-set nor a $\Pi^0_n$-set.
4. For $k \ge 1$, neither of $\Sigma^0_n(k)$, $\Pi^0_n(k)$ contains the other, and the inclusions $\Sigma^0_n(k) \cup \Pi^0_n(k) \subseteq \Delta^0_{n+1}(k)$, $\Delta^0_{n+1}(k) \subseteq \Sigma^0_{n+1}(k)$ and $\Delta^0_{n+1}(k) \subseteq \Pi^0_{n+1}(k)$ are all proper. For $n = 0$ the first is an equality and the other two are proper.
5. $D_1$ is the complement of the halting set $\mathrm{K}$.
:::

## 직관

보편 관계 $\mathrm{V}^n_1$은 $\Sigma^0_n$-집합을 모두 적어 둔 표입니다. $e$번째 줄이 $\{x : \mathrm{V}^n_1(e, x)\}$입니다. 이 표의 대각선을 뒤집은 것이 $D_n$이고, $D_n$은 $e$번째 줄과 $x = e$에서 다르므로 어느 줄과도 같지 않습니다. 한편 $D_n$은 표의 답을 부정한 것이므로 $\Pi^0_n$입니다. 첫째 단에서 이 논법은 정지 집합의 여집합이 계산 가능 열거 집합이 아니라는 것과 같은 말입니다((5)).

위로 한 단 올라가면 $D_n$과 그 여집합이 모두 들어옵니다. $J_n$은 그 둘을 한 집합에 담은 것입니다. $\operatorname{left}(x) = 0$인 곳에는 $D_n$을, $\operatorname{left}(x) = 1$인 곳에는 여집합을 적어 두었으므로, $J_n$의 답을 알면 두 집합의 답을 다 압니다. 그래서 $J_n$은 $\Sigma^0_n$일 수도 없고 $\Pi^0_n$일 수도 없습니다.

## 증명

:::idea
(1)은 대각선 논법이고 (2)는 여집합과 포함 관계이다. (3)은 $J_n$에 짝을 넣어 $D_n$과 그 여집합을 되찾는 것이고, (4)는 한 자리의 결과를 쓰지 않는 자리를 더해 옮긴 것이다.
:::

:::hint[(3)에서 $\Sigma^0_n$이 아님]
$J_n$이 $\Sigma^0_n$-집합이라 하고 $\operatorname{pair}(0, b)$를 넣어 본다. $\Pi^0_n$이 아님은 $\operatorname{pair}(1, b)$로 본다.
:::

:::proof
[[arithmetical-hierarchy|산술 위계]]를 "AH", [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]을 "CL", 산술 위계의 보편 관계를 "UN"으로 줄여 번호를 인용한다. $\overline{D_n} = \mathbb{Z}_{\ge 0} - D_n$으로 쓴다.

**(1)** UN의 (3)에 의해 $\mathrm{V}^n_1$의 여집합은 $\Pi^0_n(2)$의 원소이고, 두 인자에 모두 $x$를 넣은 것은 CL의 (1)에 의해 $\Pi^0_n(1)$의 원소이다. 곧 $D_n$은 $\Pi^0_n$-집합이다. $D_n$이 $\Sigma^0_n$-집합이라 하면 UN의 (2)에 의해 수 $e$가 있어 $D_n = \{x : \mathrm{V}^n_1(e, x)\}$이다. $x = e$를 넣으면 $e \in D_n$인 것은 정확히 $\mathrm{V}^n_1(e, e)$일 때이다. 그런데 $D_n$의 정의에 의해 $e \in D_n$인 것은 정확히 $\mathrm{V}^n_1(e, e)$가 아닐 때이므로 모순이다.

**(2)** 첫 문장은 (1)과 AH의 (3)이다. $m < n$이면 CL의 (2)에 의해 $\Sigma^0_m$-집합과 $\Pi^0_m$-집합은 모두 $\Delta^0_n$-집합이므로 $\Sigma^0_n$-집합이고 $\Pi^0_n$-집합이다. $D_n$은 $\Sigma^0_n$-집합이 아니고 $\overline{D_n}$은 $\Pi^0_n$-집합이 아니므로 둘 다 그런 집합이 아니다.

**(3)** 0 이상인 정수의 짝짓기의 (4)에 의해 $\operatorname{left}$와 $\operatorname{right}$는 원시 재귀 함수이므로 재귀 함수이다([[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)). $\operatorname{left}(x) = 0$이라는 조건은 $\operatorname{left}$의 그래프의 둘째 자리에 $0$을 넣은 것이고 $\operatorname{left}(x) \ge 1$이라는 조건은 그 여집합이므로 둘 다 재귀 관계이고([[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (2)와 (3)), CL의 (2)에 의해 $\Delta^0_{n+1}(1)$에 든다. (1), (2)와 CL의 (2)에 의해 $D_n$과 $\overline{D_n}$은 $\Delta^0_{n+1}$-집합이고, CL의 (1)에 의해 $\operatorname{right}(x) \in D_n$이라는 조건과 $\operatorname{right}(x) \notin D_n$이라는 조건도 $\Delta^0_{n+1}(1)$에 든다. $J_n$은 이것들의 교집합 둘의 합집합이므로 CL의 (4)에 의해 $\Delta^0_{n+1}$-집합이다.

0 이상인 정수의 짝짓기의 (2)에 의해 모든 수 $b$에서 $\operatorname{pair}(0, b) \in J_n$인 것은 정확히 $b \in D_n$일 때이고, $\operatorname{pair}(1, b) \in J_n$인 것은 정확히 $b \notin D_n$일 때이다. $b$에서 값이 $\operatorname{pair}(0, b)$인 함수와 $\operatorname{pair}(1, b)$인 함수는 같은 항목의 (4)에 의해 원시 재귀 함수와 상수함수, 사영을 합성한 것이므로 재귀 함수이다. $J_n$이 $\Sigma^0_n$-집합이면 CL의 (1)에 의해 $D_n$이 $\Sigma^0_n$-집합이 되어 (1)과 어긋난다. $J_n$이 $\Pi^0_n$-집합이면 $\overline{D_n}$이 $\Pi^0_n$-집합이 되어 (2)와 어긋난다.

**(4)** $A \subseteq \mathbb{Z}_{\ge 0}$와 $k \ge 1$에서 $A^{(k)}$를 $x_1 \in A$인 $\langle x_1, \dots, x_k \rangle$ 전체라 하자. $\mathscr{C}$가 $\Sigma^0_m$, $\Pi^0_m$, $\Delta^0_m$ 가운데 하나일 때 $\{\langle x \rangle : x \in A\} \in \mathscr{C}(1)$인 것은 정확히 $A^{(k)} \in \mathscr{C}(k)$일 때이다. 앞에서 뒤로는 CL의 (1)을 $\operatorname{Proj}^k_1$에 쓰고, 뒤에서 앞으로는 첫째 자리에 $\operatorname{Proj}^1_1$, 나머지 자리에 $\operatorname{Const}^1_0$을 넣는다.

그래서 $D_n^{(k)}$는 $\Pi^0_n(k)$에 들고 $\Sigma^0_n(k)$에 들지 않으며, $\overline{D_n}^{(k)}$는 그 반대이다. 세 포함은 CL의 (2)와 $\Delta^0_{n+1}(k)$의 정의이다. $J_n^{(k)}$는 $\Delta^0_{n+1}(k)$에 들고 $\Sigma^0_n(k) \cup \Pi^0_n(k)$에 들지 않으므로 첫째 포함은 등식이 아니다. $\overline{D_{n+1}}^{(k)}$는 $\Sigma^0_{n+1}(k)$에 들고 $\Pi^0_{n+1}(k)$에 들지 않으므로 $\Delta^0_{n+1}(k)$에 들지 않고, $D_{n+1}^{(k)}$는 $\Pi^0_{n+1}(k)$에 들고 $\Sigma^0_{n+1}(k)$에 들지 않으므로 $\Delta^0_{n+1}(k)$에 들지 않는다. 그래서 나머지 두 포함도 등식이 아니다.

$n = 0$일 때, AH의 (2)와 [[first-level-of-the-arithmetical-hierarchy|산술 위계의 첫째 단]]의 (2)에 의해 $\Sigma^0_0(k) \cup \Pi^0_0(k) = \Delta^0_0(k) = \Delta^0_1(k)$이다. 나머지 두 포함에 관한 것은 $D_{n+1} = D_1$로 위와 같다.

**(5)** UN의 (4)에 의해 $\mathrm{V}^1_1(x, x)$인 것은 정확히 $x \in \mathrm{K}$일 때이다.
:::

## 예시와 반례

:::example[어느 단에도 들지 않는 집합]
$B$를 $\mathrm{V}^{\operatorname{left}(x)+1}_1(\operatorname{right}(x), x)$가 아닌 수 $x$ 전체의 집합이라 하면, $B$는 어떤 $n$에서도 $\Sigma^0_n$-집합이 아니고 $\Pi^0_n$-집합도 아닙니다. 그런 $n$이 있다면 [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]의 (2)에 의해 $B$는 $\Sigma^0_{n+1}$-집합이므로, 어떤 $e$로 $B = \{x : \mathrm{V}^{n+1}_1(e, x)\}$입니다. $x = \operatorname{pair}(n, e)$를 넣으면 $\operatorname{left}(x) = n$, $\operatorname{right}(x) = e$이므로, $B$의 정의에 의해 $x \in B$인 것은 정확히 $\mathrm{V}^{n+1}_1(e, x)$가 아닐 때이고, $e$를 고른 방법에 의해 $x \in B$인 것은 정확히 $\mathrm{V}^{n+1}_1(e, x)$일 때입니다. 모순입니다. 모든 단의 표를 한 줄로 모아 대각선을 뒤집은 것입니다.
:::

:::example[$J_1$]
$n = 1$이면 $J_1$은 "$\operatorname{left}(x) = 0$이고 $\operatorname{right}(x) \notin \mathrm{K}$"이거나 "$\operatorname{left}(x) \ge 1$이고 $\operatorname{right}(x) \in \mathrm{K}$"인 $x$ 전체입니다. $J_1$은 계산 가능 열거 집합이 아니고, 그 여집합도 계산 가능 열거 집합이 아닙니다. 그런데도 $\Delta^0_2$-집합입니다.
:::

:::counterexample[$n = 0$이거나 $k = 0$인 경우]
(1)은 $n = 0$이면 성립하지 않습니다. $\Sigma^0_0(1) = \Pi^0_0(1)$이므로 $\Pi^0_0$-집합이면서 $\Sigma^0_0$-집합이 아닌 것은 없습니다. (4)는 $k = 0$이면 성립하지 않습니다. $0$자리 관계는 $\emptyset$과 $W_0$ 둘뿐이고 둘 다 재귀 관계이므로, $\Sigma^0_n(0)$, $\Pi^0_n(0)$, $\Delta^0_n(0)$은 모든 $n$에서 이 둘로 이루어진 같은 집합입니다. 여기서 $W_0$은 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것입니다.
:::

## 확인 질문

:::check[$D_n$ 대신 $\{x : \mathrm{V}^n_1(x, x)\}$로 대각선 논법을 쓰면 무엇을 얻는가?]
이 집합은 $D_n$의 여집합이고 $\Sigma^0_n$-집합입니다. 표의 줄 가운데 하나이므로 "어느 줄과도 다르다"는 결론은 나오지 않습니다. 대각선을 **뒤집은** 것이어야 모든 줄과 다릅니다. 다만 (2)에 의해 이 집합은 $\Pi^0_n$-집합이 아닙니다.
:::

:::check[$\Delta^0_{n+1}$-집합은 모두 $\Sigma^0_n$-집합 하나와 $\Pi^0_n$-집합 하나의 합집합인가?]
$J_n$은 그런 꼴입니다. $\operatorname{left}(x) \ge 1$인 쪽이 $\Sigma^0_n$-집합이고 $\operatorname{left}(x) = 0$인 쪽이 $\Pi^0_n$-집합이기 때문입니다. 그러나 모두 그런 것은 아닙니다. $\mathrm{V}^n_1(\operatorname{left}(x), x)$가 아니고 $\mathrm{V}^n_1(\operatorname{right}(x), x)$인 수 $x$ 전체를 $E$라 합시다. 두 조건이 하나는 $\Pi^0_n$, 하나는 $\Sigma^0_n$이므로 $E$는 $\Delta^0_{n+1}$-집합입니다. $E$가 $A = \{x : \mathrm{V}^n_1(a, x)\}$와 $B = \{x : \mathrm{V}^n_1(b, x) \text{가 아니다}\}$의 합집합이라면 $x = \operatorname{pair}(a, b)$에서, $x \in A \cup B$인 것은 정확히 $\mathrm{V}^n_1(a, x)$이거나 $\mathrm{V}^n_1(b, x)$가 아닐 때, 곧 정확히 $x \notin E$일 때이므로 모순입니다.
:::
