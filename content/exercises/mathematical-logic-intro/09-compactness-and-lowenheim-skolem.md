---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "The Compactness Theorem 절, Problem, content/first-order-logic/completeness/compactness.tex:157–166 — 문제 '모든 수로 나누어지는 원소'와 같은 발상(콤팩트성으로 표준 모형에 없는 원소를 얻는다. 출처는 모든 숫자항보다 큰 원소를, 이 문제는 모든 양의 정수의 배수인 원소를 얻는다)"
  - ref: open-logic-project-text
    loc: "Expressing Relations in a Structure 절, 첫째 Problem 의 2, content/first-order-logic/models-theories/expressing-relations.tex:80–88 — 문제 '모든 수로 나누어지는 원소'의 문장 D_n 은 출처가 찾으라는 '나누어진다'를 나타내는 논리식에 숫자항을 넣은 것이다"
added: 2026-12-16
---

:::exercise[귀결에 꼭 필요한 유한 부분집합]
$\dot{d} = f^0_1$로 두고, 자연수 $n$마다 $P_n = R^1_n$으로 둔다. $L = \{\dot{d}\} \cup \{P_n : n \in \mathbb{N}\}$이라 하고, 자연수 $n$마다 $I_n = \forall x_1 (P_n(x_1) \to P_{n+1}(x_1))$로 두어
$$
\Gamma = \{P_1(\dot{d})\} \cup \{I_n : n \in \mathbb{N}\}
$$
이라 하자. $\Gamma_5 = \{P_1(\dot{d}), I_1, I_2, I_3, I_4\}$로 둔다.

1. $\Gamma_5 \models P_5(\dot{d})$임을 보여라.
2. $\Gamma$의 유한 부분집합 $\Gamma_0$이 $\Gamma_0 \models P_5(\dot{d})$를 만족시키면 $\Gamma_5 \subseteq \Gamma_0$임을 보여라.
:::

:::solution
1. $\mathfrak{M} \models \Gamma_5$이고 $a = \dot{d}^{\mathfrak{M}}$이라 하자. [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)와 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)에 의해 $\mathfrak{M} \models P_n(\dot{d})$인 것은 정확히 $\langle a \rangle \in P_n^{\mathfrak{M}}$일 때이다. $\langle a \rangle \in P_1^{\mathfrak{M}}$이다. $1 \le n \le 4$이고 $\langle a \rangle \in P_n^{\mathfrak{M}}$이면, $\mathfrak{M} \models I_n$에 만족은 자유변수의 값으로 정해진다의 (5)의 (ii)를 $a$에서 쓰고 항의 값과 만족의 (2)의 (iv)를 쓰면 $\langle a \rangle \in P_{n+1}^{\mathfrak{M}}$이다. 네 번 되풀이하면 $\langle a \rangle \in P_5^{\mathfrak{M}}$, 곧 $\mathfrak{M} \models P_5(\dot{d})$이다.

2. $\Gamma_5$의 원소 $B$마다, $\Gamma - \{B\}$의 모형이면서 $P_5(\dot{d})$가 거짓인 $L$-구조를 만든다. 그러면 $B \notin \Gamma_0$일 때 $\Gamma_0 \subseteq \Gamma - \{B\}$이므로 그 구조가 $\Gamma_0$의 모형이고 $P_5(\dot{d})$를 거짓으로 만들어 $\Gamma_0 \models P_5(\dot{d})$와 어긋난다. 그래서 $\Gamma_5$의 모든 원소가 $\Gamma_0$에 든다.

   정의역이 $\{1\}$이고 $\dot{d}$를 $1$로 해석하는 $L$-구조를 생각한다. 정수 $k$($0 \le k \le 4$)마다 $P_n$을 $n \le k$이면 $\{\langle 1 \rangle\}$로, $n > k$이면 $\emptyset$으로 해석한 것을 $\mathfrak{M}_k$라 하자. 1과 같은 계산으로, $\mathfrak{M}_k \models P_n(\dot{d})$인 것은 정확히 $n \le k$일 때이고, $\mathfrak{M}_k \models I_n$인 것은 정확히 "$n \le k$이면 $n + 1 \le k$"일 때, 곧 $n \ne k$일 때이다. 그래서
   - $\mathfrak{M}_0$에서는 $P_1(\dot{d})$만 거짓이고 모든 $I_n$이 참이다. 이것이 $B = P_1(\dot{d})$일 때의 구조이다.
   - $1 \le k \le 4$이면 $\mathfrak{M}_k$에서 $P_1(\dot{d})$가 참이고 $I_n$ 가운데 $I_k$만 거짓이다. 이것이 $B = I_k$일 때의 구조이다.

   어느 경우든 $5 > k$이므로 $P_5(\dot{d})$는 거짓이다. [[compactness-theorem|콤팩트성 정리 (1차 논리)]]의 (3)이 주는 유한 부분집합은 이 $\Gamma$에서 정확히 $\Gamma_5$를 포함하는 유한 부분집합이다(1과 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (3)의 (iii)).
:::

:::exercise[참인 산술 문장의 덮인 모형]
[[structure-for-a-language|L-구조]]의 (4)의 $L_A$와 $\mathfrak{N}$, [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 숫자항 $\underline{n}$을 쓴다. $\mathfrak{N}$에서 참인 $L_A$-문장 전체의 집합을 $\Theta$라 하고, $\mathfrak{M}$이 정의역이 $D$인 $L_A$-구조로서 $\mathfrak{M} \models \Theta$라 하자.

1. $n$을 $\underline{n}^{\mathfrak{M}}$으로 보내는 함수가 $\mathbb{Z}_{\ge 0}$에서 $D$로의 단사임을 보여라.
2. 모든 닫힌 $L_A$-항 $t$에서 $t^{\mathfrak{M}} = \underline{t^{\mathfrak{N}}}^{\mathfrak{M}}$임을 보여라.
3. $\mathfrak{M}$이 덮인 구조이면 $\mathfrak{M} \cong \mathfrak{N}$임을 보여라.
:::

:::solution
아래에서 자주 쓰는 사실: $\mathfrak{N}$에서 참인 $L_A$-문장은 $\Theta$의 원소이므로 $\mathfrak{M}$에서도 참이다. 또 산술의 비표준 모형의 (1)에 의해 $\underline{n}^{\mathfrak{N}} = n$이다.

1. $m \ne n$이면 $\underline{m}^{\mathfrak{N}} = m \ne n = \underline{n}^{\mathfrak{N}}$이므로, [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)와 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1), (4)의 (ii)에 의해 $\neg\, \underline{m} \doteq \underline{n}$이 $\mathfrak{N}$에서 참이다. 그래서 $\mathfrak{M}$에서도 참이고 $\underline{m}^{\mathfrak{M}} \ne \underline{n}^{\mathfrak{M}}$이다.

2. 닫힌 $L_A$-항 $t$와 $n = t^{\mathfrak{N}}$에서 $t^{\mathfrak{N}} = n = \underline{n}^{\mathfrak{N}}$이므로 같은 이유로 문장 $t \doteq \underline{n}$이 $\mathfrak{N}$에서 참이고, 그래서 $\mathfrak{M}$에서 참이어서 $t^{\mathfrak{M}} = \underline{n}^{\mathfrak{M}}$이다.

3. $h(n) = \underline{n}^{\mathfrak{M}}$으로 두자. 1에 의해 $h$는 단사이다. $\mathfrak{M}$이 덮인 구조이면 $D$의 모든 원소는 어떤 닫힌 $L_A$-항 $t$의 값 $t^{\mathfrak{M}}$이고, 2에 의해 이것은 $h(t^{\mathfrak{N}})$이므로 $h$는 전사이다.

   [[isomorphic-structures|구조의 동형]]의 조건 (a): 산술의 비표준 모형의 (1)에 의해 $h(0) = \dot{0}^{\mathfrak{M}}$이고 $h(n + 1) = \dot{s}^{\mathfrak{M}}(h(n))$이다. $m, n \in \mathbb{Z}_{\ge 0}$에서 닫힌 항 $t = \underline{m} \mathbin{\dot{+}} \underline{n}$은 $t^{\mathfrak{N}} = m + n$이므로, 2와 만족은 자유변수의 값으로 정해진다의 (1)에 의해
   $$
   \begin{aligned}
   \dot{+}^{\mathfrak{M}}(h(m), h(n)) &= t^{\mathfrak{M}} \\
   &= h(m + n)
   \end{aligned}
   $$
   이다. $\dot{\times}$도 $t = \underline{m} \mathbin{\dot{\times}} \underline{n}$으로 같다. 조건 (b): $m < n$이면 $\underline{m} \mathrel{\dot{<}} \underline{n}$이, 아니면 그 부정이 $\mathfrak{N}$에서 참이므로, $\langle h(m), h(n) \rangle \in \dot{<}^{\mathfrak{M}}$인 것은 정확히 $m < n$일 때이다. 그래서 $h$는 $\mathfrak{N}$에서 $\mathfrak{M}$으로의 동형사상이다.

   거꾸로 $\mathfrak{M} \cong \mathfrak{N}$이면 $\mathfrak{M}$이 덮인 구조라는 것은 [[uncovered-model|덮이지 않은 모형]]의 예 '참인 산술 문장 전체의 덮이지 않은 모형'의 논법이다. $\Theta$의 모형 가운데 $\mathfrak{N}$과 동형인 것은 정확히 덮인 것이다.
:::

:::exercise[모든 수로 나누어지는 원소]
$\Theta$를 $\mathfrak{N}$에서 참인 $L_A$-문장 전체의 집합으로 두고, $\dot{c} = f^0_2$, $L' = L_A \cup \{\dot{c}\}$라 하자. 자연수 $n$마다 $L'$-문장
$$
D_n = \exists x_2\, \dot{c} \doteq (\underline{n} \mathbin{\dot{\times}} x_2)
$$
를 두고 $\Gamma' = \Theta \cup \{\neg\, \dot{c} \doteq \dot{0}\} \cup \{D_n : n \in \mathbb{N}\}$이라 하자.

1. $\Gamma'$이 모형을 가짐을 보여라.
2. $\mathfrak{M}'$이 $\Gamma'$의 모형이고 $b = \dot{c}^{\mathfrak{M}'}$이면, $b$가 어떤 숫자항의 값도 아님을 보이고, $\mathfrak{M}'|_{L_A}$가 산술의 비표준 모형임을 보여라.
:::

:::solution
1. $\dot{c} = f^0_2$는 $L_A$의 원소가 아닌 상수 기호이므로 $L'$은 언어이다. 자연수 $N$마다
   $$
   \begin{aligned}
   \Gamma'_N = \Theta &\cup \{\neg\, \dot{c} \doteq \dot{0}\} \\
   &\cup \{D_n : n \le N\}
   \end{aligned}
   $$
   으로 두면 $(\Gamma'_N)$은 증가하는 집합열이고 합집합이 $\Gamma'$이므로, $\Gamma'$의 유한 부분집합은 [[lindenbaum-lemma-propositional|린덴바움 보조정리]]의 (1)에 의해 어떤 $\Gamma'_N$에 든다.

   [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)에 의해 $\mathfrak{N}$의 $L'$으로의 확장 $\mathfrak{N}'_N$으로서 $\dot{c}$를 $N!$로 해석하는 것이 있다. 같은 항목의 (2)의 (iii)에 의해 $\mathfrak{N}'_N \models \Theta$이다. [[factorial|계승]]의 (2)에 의해 $N! \ge 1$이므로 $\mathfrak{N}'_N \models \neg\, \dot{c} \doteq \dot{0}$이다. $1 \le n \le N$이면 계승의 (2)에 의해 $N! = nm$인 정수 $m$이 있고, $N! > 0$, $n > 0$이므로 $m > 0$이다. 구조의 축소와 확장의 (2)의 (i)과 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 (1)에 의해 $\underline{n}^{\mathfrak{N}'_N} = n$이므로, $x_2$에 $m$을 주는 할당이 $\dot{c} \doteq (\underline{n} \mathbin{\dot{\times}} x_2)$를 만족시키고 $\mathfrak{N}'_N \models D_n$이다. 그래서 $\mathfrak{N}'_N \models \Gamma'_N$이고, $\Gamma'$은 유한 만족가능하다. [[compactness-theorem|콤팩트성 정리 (1차 논리)]]의 (1)에 의해 $\Gamma'$은 모형을 갖는다.

2. $\mathfrak{M} = \mathfrak{M}'|_{L_A}$로 두면 구조의 축소와 확장의 (2)의 (iii)에 의해 $\mathfrak{M} \models \Theta$이고, (2)의 (i)에 의해 닫힌 $L_A$-항의 값은 $\mathfrak{M}$과 $\mathfrak{M}'$에서 같다. $b = \underline{k}^{\mathfrak{M}'}$인 $k \in \mathbb{Z}_{\ge 0}$이 있다고 하자.
   - $k = 0$이면 $b = \dot{0}^{\mathfrak{M}'}$이어서 $\neg\, \dot{c} \doteq \dot{0}$과 어긋난다.
   - $k \ge 1$이면 문장 $\forall x_2\, \neg\, \underline{k} \doteq (\underline{k + 1} \mathbin{\dot{\times}} x_2)$가 $\mathfrak{N}$에서 참이다. $m \in \mathbb{Z}_{\ge 0}$에서 $m = 0$이면 $(k + 1)m = 0 < k$이고, $m \ge 1$이면 $(k + 1)m \ge k + 1 > k$이기 때문이다. 그래서 이 문장은 $\Theta$의 원소이고 $\mathfrak{M}'$에서 참이다. 한편 $D_{k+1}$이 $\mathfrak{M}'$에서 참이므로 어떤 $a$에서 $b = \dot{\times}^{\mathfrak{M}'}(\underline{k + 1}^{\mathfrak{M}'}, a)$인데, $b = \underline{k}^{\mathfrak{M}'}$이므로 이 $a$가 위 문장과 어긋난다.

   그래서 $b$는 숫자항의 값이 아니다. $\mathfrak{N}$에서 $\mathfrak{M}$으로의 동형사상 $h$가 있다면 $b = h(n)$인 $n$이 있고, 산술의 비표준 모형의 (1)과 [[isomorphic-structures|구조의 동형]]의 (2)에 의해 $h(n) = h(\underline{n}^{\mathfrak{N}}) = \underline{n}^{\mathfrak{M}}$이어서 어긋난다. 그래서 $\mathfrak{M}$은 $\Theta$를 모두 참으로 만들고 $\mathfrak{N}$과 동형이 아닌, 산술의 비표준 모형이다. $\mathfrak{N}$에서는 모든 양의 정수의 배수인 수가 $0$뿐이지만, $\mathfrak{M}$의 원소 $b$는 $0$이 아니면서 모든 숫자항의 "배수"이다.
:::

:::exercise[무한 구조에서 참인 문장 하나]
$L$이 언어이고 $A$가 $L$-문장이며, 정의역이 무한집합인 모든 $L$-구조에서 $A$가 참이라 하자. 자연수 $N$이 있어서, 정의역이 원소를 $N$개 갖는 부분집합을 갖는 모든 $L$-구조에서 $A$가 참임을 보여라.
:::

:::solution
[[sentences-about-size|크기를 말하는 문장]]의 (1)에 의해 $\Gamma_\infty \subseteq \mathrm{Sent}_L$이고, (8)에 의해 $\Gamma_\infty$의 모형은 정확히 정의역이 무한집합인 $L$-구조이다. 그래서 가정은 $\Gamma_\infty \models A$를 말한다. [[compactness-theorem|콤팩트성 정리 (1차 논리)]]의 (3)에 의해 $\Gamma_0 \models A$인 유한 부분집합 $\Gamma_0 \subseteq \Gamma_\infty$가 있다.

자연수 $N$마다 $\Delta_N = \{A_{\ge n} : n \le N\}$으로 두면 $(\Delta_N)$은 증가하는 집합열이고 합집합이 $\Gamma_\infty$이므로, [[lindenbaum-lemma-propositional|린덴바움 보조정리]]의 (1)에 의해 $\Gamma_0 \subseteq \Delta_N$인 $N$이 있다. $\mathfrak{M}$의 정의역이 원소를 $N$개 갖는 부분집합을 가지면, 크기를 말하는 문장의 (4)에 의해 $\mathfrak{M} \models A_{\ge N}$이고 (7)에 의해 $n \le N$인 모든 $A_{\ge n}$이 참이다. 그래서 $\mathfrak{M} \models \Delta_N$, $\mathfrak{M} \models \Gamma_0$이고, $\Gamma_0 \models A$이므로 $\mathfrak{M} \models A$이다.

[[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)에 의해 정의역이 $\{1, \dots, N\}$인 $L$-구조가 있고, 그 구조에서 $A$가 참이다. 그래서 $A$가 참인 구조가 정확히 정의역이 무한인 구조일 수는 없다. 이것은 [[finiteness-is-not-first-order|유한성은 1차 문장으로 말할 수 없다]]의 (4)의 다른 증명이다.
:::

:::exercise[원소가 짝수 개인 유한 구조]
$L$이 언어라 하자.

1. $\Lambda \subseteq \mathrm{Sent}_L$로서 "모든 $L$-구조 $\mathfrak{M}$에서 $\mathfrak{M} \models \Lambda$인 것은 정확히 $\mathfrak{M}$의 정의역이 유한집합이고 원소의 개수가 짝수일 때"인 것은 없음을 보여라.
2. "짝수"를 "$2$"로 바꾸면 그런 $\Lambda$가 있음을 보여라.
:::

:::solution
1. 그런 $\Lambda$가 있다고 하자. 자연수 $n$마다 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)에 의해 정의역이 $\{1, \dots, 2n\}$인 $L$-구조가 있다. 그 정의역은 유한집합이고 원소의 개수 $2n$은 짝수이며 $2n \ge n$이므로, 이 구조는 $\Lambda$의 모형이다. [[finiteness-is-not-first-order|유한성은 1차 문장으로 말할 수 없다]]의 (2)에 의해 $\Lambda$는 정의역이 가산 무한인 $L$-구조를 모형으로 갖는데, 그 정의역은 유한집합이 아니므로 $\Lambda$의 성질과 어긋난다.

2. $\Lambda = \{A_{=2}\}$로 두면 [[sentences-about-size|크기를 말하는 문장]]의 (6)에 의해 $\mathfrak{M} \models \Lambda$인 것은 정확히 정의역이 유한집합이고 원소가 $2$개일 때이다. 1과 다른 점은 모형의 크기가 위로 막혀 있다는 것이다. 유한성은 1차 문장으로 말할 수 없다의 (2)는 크기가 **얼마든지 큰** 유한 모형이 있을 때만 무한 모형을 준다.
:::
