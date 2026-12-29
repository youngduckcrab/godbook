---
title: 고전형 근계
title_en: Classical Root Systems
aliases: [고전 근계, A형 근계, B형 근계, C형 근계, D형 근계, 고전형 근계의 바일 군, 부호 치환군, classical root systems, root systems of type A B C D, signed permutations, hyperoctahedral group]
kind: theorem
field: lie-groups
msc: ["17B22", "20F55"]
level: undergrad
summary: "표준기저의 벡터를 더하고 빼서 만든 네 계열의 유한집합이 근계임을 확인하고, 밑과 양근, 가장 높은 근을 적는다. 이들의 형은 딘킨 도형의 표의 A, B, C, D 이고, 계수가 작으면 이름이 겹친다. 바일 군은 좌표를 치환하고 부호를 바꾸는 사상들로 이루어지며 위수를 셀 수 있다."
requires: [classification-of-connected-dynkin-diagrams, cartan-matrix-of-a-root-system, root-system, base-of-a-root-system, weyl-group-of-a-root-system, irreducible-root-system, standard-inner-product, standard-basis, orthogonal-map, linear-map-determined-by-basis, independent-and-spanning-bounds, dimension-of-subspace, symmetric-group, order-of-symmetric-group, product-of-transpositions, number-of-functions, subgroup-generated-by-a-subset, group-homomorphism, group-isomorphism]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "20.3절 Abstract root systems, Example 20.12–20.14 p.103–104; 21.1절 Example 21.4 p.105; 21.2절 The Weyl group, Example 21.8 p.106; 21.4절 Example 21.18 p.108; 21.5절 Dual root system p.109; 23.1절 Example 23.5 p.115; 23.8절 Remark 23.18 p.121; 32.2절 The maximal root p.164"
    checked: original
    note: "근계의 벡터와 단순근은 출처와 같다. 출처는 이 벡터들을 고전 리 대수의 근으로 얻고, 근계라는 것도 리 대수의 정리에서 나온다. 이 항목은 리 대수를 쓰지 않고 벡터만으로 확인한다. Remark 23.18 은 작은 계수의 겹침이다. 예 '계수가 3 인 D 와 A' 는 그 가운데 D₃ 과 A₃ 의 것이다. 32.2절에는 sl_n 의 가장 높은 근이 있다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "2.2절 Example 2.2.12 p.58–59; 2.5절 Classical Lie algebras revisited, Proposition 2.5.4 p.84, Remark 2.5.5 p.84–85, Definition 2.5.11 과 Exercise 2.5.12 p.88–89, Proposition 2.5.13 과 Remark 2.5.14 p.89, Remark 2.5.15 p.89–90; 3.2절 Finite root systems, Table 7 p.134, Table 8 p.135"
    checked: original
    note: "출처는 고전 리 대수의 근으로 이 벡터들을 얻는다. B, C, D 의 단순근의 번호는 이 항목과 거꾸로이다. (4)의 부호 치환은 Definition 2.5.11 의 것이다. (4)의 (i)은 Remark 2.5.15, (ii)는 Proposition 2.5.13, (iii)은 Remark 2.5.14 이다. (5)의 계수는 Table 7 의 것과 같다. 반례 '바일 군보다 많은 대칭' 에서 밑의 두 원소를 맞바꾸는 것은 Table 8 의 D_n 의 대칭과 같다. 부호 치환의 개수는 출처의 연습문제이고, 이 항목은 직접 센다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
근계, 반사 $s_\alpha$, 쌍대 근계는 [[root-system|근계]], 밑과 양근은 [[base-of-a-root-system|근계의 밑]], 바일 군은 [[weyl-group-of-a-root-system|근계의 바일 군]], 가장 높은 근은 [[irreducible-root-system|기약 근계와 가장 높은 근]], 형의 이름은 [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]]의 것이다. $\mathbb{R}^N$에는 [[standard-inner-product|표준내적]]을 주고 $e_1, \dots, e_N$은 [[standard-basis|표준기저]]이다.

**네 계열.** $n \ge 1$이 정수라 하자. $\mathbb{R}^{n+1}$의 부분공간
$$
\begin{aligned}
H_n = \{x \in \mathbb{R}^{n+1} :\ & x_1 + \cdots \\
& + x_{n+1} = 0\}
\end{aligned}
$$
과 다음 유한집합을 생각한다. 부호는 따로따로 고른다.

- $\Phi(\mathrm{A}_n) = \{e_i - e_j : 1 \le i, j \le n + 1,\ i \ne j\} \subseteq H_n$
- $\Phi(\mathrm{B}_n) = \{\pm e_i \pm e_j : 1 \le i < j \le n\} \cup \{\pm e_i : 1 \le i \le n\} \subseteq \mathbb{R}^n$
- $\Phi(\mathrm{C}_n) = \{\pm e_i \pm e_j : 1 \le i < j \le n\} \cup \{\pm 2e_i : 1 \le i \le n\} \subseteq \mathbb{R}^n$
- $\Phi(\mathrm{D}_n) = \{\pm e_i \pm e_j : 1 \le i < j \le n\} \subseteq \mathbb{R}^n$ ($n \ge 2$일 때)

다음이 성립한다.

1. (근계와 밑) $\Phi(\mathrm{A}_n)$은 $H_n$ 안의 근계이고, $\Phi(\mathrm{B}_n)$, $\Phi(\mathrm{C}_n)$, $\Phi(\mathrm{D}_n)$은 $\mathbb{R}^n$ 안의 근계이다. 계수는 모두 $n$이다. 근의 개수는 차례로 $n(n+1)$, $2n^2$, $2n^2$, $2n(n-1)$이다. $\alpha_i = e_i - e_{i+1}$로 두면 다음은 번호 붙인 밑이다.
   - $\Phi(\mathrm{A}_n)$: $\alpha_1, \dots, \alpha_n$
   - $\Phi(\mathrm{B}_n)$: $\alpha_1, \dots, \alpha_{n-1}, e_n$
   - $\Phi(\mathrm{C}_n)$: $\alpha_1, \dots, \alpha_{n-1}, 2e_n$
   - $\Phi(\mathrm{D}_n)$: $\alpha_1, \dots, \alpha_{n-1}, e_{n-1} + e_n$
2. (양근) (1)의 밑에 관한 양근은 $\Phi(\mathrm{A}_n)$에서 $i < j$인 $e_i - e_j$ 전체이고, 나머지 셋에서는 $i < j$인 $e_i - e_j$와 $e_i + e_j$ 전체에 $\Phi(\mathrm{B}_n)$이면 모든 $e_i$를, $\Phi(\mathrm{C}_n)$이면 모든 $2e_i$를 더한 것이다.
3. (형)
   - (i) $n \ge 1$이면 $\Phi(\mathrm{A}_n)$은 $\mathrm{A}_n$형, $n \ge 2$이면 $\Phi(\mathrm{B}_n)$은 $\mathrm{B}_n$형, $n \ge 3$이면 $\Phi(\mathrm{C}_n)$은 $\mathrm{C}_n$형, $n \ge 4$이면 $\Phi(\mathrm{D}_n)$은 $\mathrm{D}_n$형이다. (1)의 번호는 표의 번호와 같다.
   - (ii) $\Phi(\mathrm{B}_1)$과 $\Phi(\mathrm{C}_1)$은 $\mathrm{A}_1$형, $\Phi(\mathrm{C}_2)$는 $\mathrm{B}_2$형, $\Phi(\mathrm{D}_2)$는 $\mathrm{A}_1 \times \mathrm{A}_1$형, $\Phi(\mathrm{D}_3)$은 $\mathrm{A}_3$형이다.
   - 따라서 $\Phi(\mathrm{D}_2)$만 기약이 아니다.
4. (바일 군) $n \ge 1$이고 $\Phi(\mathrm{D}_n)$에서는 $n \ge 2$라 하자. $\sigma \in S_n$과 $\eta_1, \dots, \eta_n \in \{1, -1\}$에 대하여, 모든 $i$에서 $T(e_i) = \eta_i e_{\sigma(i)}$인 선형사상 $T : \mathbb{R}^n \to \mathbb{R}^n$을 **부호 치환**(signed permutation)이라 한다. $\sigma$와 $\eta_i$는 $T$에서 하나로 정해진다. $\eta_i = -1$인 $i$의 개수를 $T$의 부호의 개수라 한다.
   - (i) $\sigma \in S_{n+1}$에 대하여 모든 $i$에서 $P_\sigma(e_i) = e_{\sigma(i)}$인 선형사상 $P_\sigma : \mathbb{R}^{n+1} \to \mathbb{R}^{n+1}$은 $H_n$을 $H_n$으로 보낸다. $\sigma$를 $P_\sigma$의 $H_n$으로의 제한으로 보내는 함수는 [[symmetric-group|대칭군]] $S_{n+1}$에서 $\Phi(\mathrm{A}_n)$의 바일 군으로의 군의 동형사상이다. 바일 군의 위수는 $(n+1)!$이다.
   - (ii) $\Phi(\mathrm{B}_n)$과 $\Phi(\mathrm{C}_n)$의 바일 군은 같고, 부호 치환 전체의 집합이다. 위수는 $2^n\,n!$이다.
   - (iii) $\Phi(\mathrm{D}_n)$의 바일 군은 부호의 개수가 짝수인 부호 치환 전체의 집합이다. 위수는 $2^{n-1}\,n!$이다.
5. (가장 높은 근) (1)의 밑에 관한 가장 높은 근은 다음과 같다. $\gamma$는 (1)에 적은 밑의 마지막 원소이다.
   - $\Phi(\mathrm{A}_n)$: $e_1 - e_{n+1} = \alpha_1 + \cdots + \alpha_n$
   - $\Phi(\mathrm{B}_n)$, $n \ge 2$: $e_1 + e_2 = \alpha_1 + 2\alpha_2 + \cdots + 2\alpha_{n-1} + 2\gamma$
   - $\Phi(\mathrm{C}_n)$: $2e_1 = 2\alpha_1 + \cdots + 2\alpha_{n-1} + \gamma$
   - $\Phi(\mathrm{D}_n)$, $n \ge 3$: $e_1 + e_2 = \alpha_1 + 2\alpha_2 + \cdots + 2\alpha_{n-2} + \alpha_{n-1} + \gamma$

   $\Phi(\mathrm{B}_1)$에서는 $e_1$이다. 가운데의 $2\alpha_2 + \cdots$는 $n$이 작아 항이 없으면 $0$이다.
6. (쌍대) $\Phi(\mathrm{B}_n)^\vee = \Phi(\mathrm{C}_n)$, $\Phi(\mathrm{C}_n)^\vee = \Phi(\mathrm{B}_n)$이고, $\Phi(\mathrm{A}_n)$과 $\Phi(\mathrm{D}_n)$의 쌍대 근계는 자기 자신이다.
:::

:::english
Let $n\ge1$, let $H_n=\{x\in\mathbb R^{n+1}:x_1+\dots+x_{n+1}=0\}$, and with independent choices of signs put

- $\Phi(\mathrm A_n)=\{e_i-e_j:i\neq j\}\subseteq H_n$,
- $\Phi(\mathrm B_n)=\{\pm e_i\pm e_j:i<j\}\cup\{\pm e_i\}\subseteq\mathbb R^n$,
- $\Phi(\mathrm C_n)=\{\pm e_i\pm e_j:i<j\}\cup\{\pm2e_i\}\subseteq\mathbb R^n$,
- $\Phi(\mathrm D_n)=\{\pm e_i\pm e_j:1\le i<j\le n\}\subseteq\mathbb R^n$ (for $n\ge2$).

1. These are root systems of rank $n$ in $H_n$, resp. $\mathbb R^n$, with $n(n+1)$, $2n^2$, $2n^2$, $2n(n-1)$ roots respectively. With $\alpha_i=e_i-e_{i+1}$, numbered bases are $\alpha_1,\dots,\alpha_n$ for $\mathrm A_n$, and $\alpha_1,\dots,\alpha_{n-1}$ followed by $e_n$, $2e_n$, $e_{n-1}+e_n$ for $\mathrm B_n$, $\mathrm C_n$, $\mathrm D_n$.
2. The positive roots are the $e_i-e_j$ with $i<j$ for $\mathrm A_n$; for the others they are the $e_i\pm e_j$ with $i<j$, together with all $e_i$ for $\mathrm B_n$ and all $2e_i$ for $\mathrm C_n$.
3. (i) $\Phi(\mathrm A_n)$ ($n\ge1$), $\Phi(\mathrm B_n)$ ($n\ge2$), $\Phi(\mathrm C_n)$ ($n\ge3$), $\Phi(\mathrm D_n)$ ($n\ge4$) have the type their name indicates, with the numbering of the table. (ii) $\Phi(\mathrm B_1)$ and $\Phi(\mathrm C_1)$ have type $\mathrm A_1$, $\Phi(\mathrm C_2)$ has type $\mathrm B_2$, $\Phi(\mathrm D_2)$ has type $\mathrm A_1\times\mathrm A_1$, $\Phi(\mathrm D_3)$ has type $\mathrm A_3$. So only $\Phi(\mathrm D_2)$ is reducible.
4. A **signed permutation** is a linear map $T$ of $\mathbb R^n$ with $T(e_i)=\eta_ie_{\sigma(i)}$, $\sigma\in S_n$, $\eta_i\in\{1,-1\}$. (i) Permuting coordinates gives an isomorphism from $S_{n+1}$ onto the Weyl group of $\Phi(\mathrm A_n)$, which has order $(n+1)!$. (ii) $\Phi(\mathrm B_n)$ and $\Phi(\mathrm C_n)$ have the same Weyl group, the set of all signed permutations, of order $2^nn!$. (iii) For $n\ge2$ the Weyl group of $\Phi(\mathrm D_n)$ is the set of signed permutations with an even number of $\eta_i=-1$, of order $2^{n-1}n!$.
5. With respect to these bases, whose last element we call $\gamma$, the highest roots are $e_1-e_{n+1}=\alpha_1+\dots+\alpha_n$ for $\mathrm A_n$; $e_1+e_2=\alpha_1+2\alpha_2+\dots+2\alpha_{n-1}+2\gamma$ for $\mathrm B_n$, $n\ge2$ (and $e_1$ for $n=1$); $2e_1=2\alpha_1+\dots+2\alpha_{n-1}+\gamma$ for $\mathrm C_n$; $e_1+e_2=\alpha_1+2\alpha_2+\dots+2\alpha_{n-2}+\alpha_{n-1}+\gamma$ for $\mathrm D_n$, $n\ge3$.
6. $\Phi(\mathrm B_n)^\vee=\Phi(\mathrm C_n)$ and $\Phi(\mathrm C_n)^\vee=\Phi(\mathrm B_n)$; $\Phi(\mathrm A_n)$ and $\Phi(\mathrm D_n)$ are their own duals.
:::

## 직관

네 계열은 모두 좌표를 가지고 노는 놀이입니다. 허락된 움직임이 무엇인지만 다릅니다.

$e_i - e_j$의 거울은 $i$번째 좌표와 $j$번째 좌표를 맞바꿉니다. 이 거울만 있으면 좌표의 순서를 마음대로 섞을 수 있고, 그것이 $\mathrm{A}$ 계열입니다. 좌표의 합은 섞어도 변하지 않으므로 합이 $0$인 공간에서 봅니다. 여기에 좌표 하나의 부호를 바꾸는 거울을 더하면 $\mathrm{B}$ 계열과 $\mathrm{C}$ 계열이 됩니다. 거울은 방향만 보므로 $e_i$라고 하든 $2e_i$라고 하든 같은 거울입니다. 그래서 두 계열은 바일 군이 같고 근의 길이만 다릅니다. 부호를 꼭 두 개씩만 바꿀 수 있게 하면 $\mathrm{D}$ 계열입니다.

정수 조건도 쉽게 보입니다. 길이의 제곱이 $2$인 정수벡터 $\alpha$에서는 $n(\beta, \alpha) = \langle \beta, \alpha \rangle$이어서, 정수벡터끼리라면 저절로 정수입니다. $e_i$와 $2e_i$가 섞이는 것만 따로 보면 됩니다.

계수가 작을 때 이름이 겹치는 것도 그림으로 볼 수 있습니다. $\mathbb{R}^2$에서 $\Phi(\mathrm{B}_2)$는 정사각형의 꼭짓점과 변의 중점이고, $\Phi(\mathrm{C}_2)$는 그것을 $45°$ 돌려 키운 모양입니다.

## 증명

:::idea
반사가 좌표를 맞바꾸거나 부호를 바꾸는 사상이라는 것을 먼저 봅니다. 그러면 근이 근으로 가는 것은 보기만 하면 되고, 바일 군도 바로 읽힙니다. 밑은 양근 하나하나를 단순근의 합으로 직접 적어 확인합니다.
:::

:::hint
$e_i - e_j$, $e_i + e_j$, $e_i$가 정하는 반사가 표준기저의 벡터를 어디로 보내는지 적어 보세요.
:::

:::hint
$e_i - e_j = \alpha_i + \cdots + \alpha_{j-1}$입니다. $e_i + e_j$는 $e_i - e_j$에 무엇을 더한 것일까요? $\mathrm{D}$ 계열에서는 $e_j$를 쓸 수 없으니 $e_n$을 거쳐 가세요.
:::

:::hint
(4)의 (iii)에서 $s_{e_i - e_j}$와 $s_{e_i + e_j}$를 이어서 적용하면 어떤 사상이 될까요?
:::

:::proof
**반사.** $i \ne j$라 하자. $\langle e_i \pm e_j, e_i \pm e_j \rangle = 2$이므로 $s_{e_i - e_j}(x) = x - (x_i - x_j)(e_i - e_j)$이고, 이것은 $e_i$와 $e_j$를 맞바꾸고 나머지 $e_k$를 그대로 둔다. $s_{e_i + e_j}(x) = x - (x_i + x_j)(e_i + e_j)$는 $e_i$를 $-e_j$로, $e_j$를 $-e_i$로 보내고 나머지를 그대로 둔다. $s_{e_i} = s_{2e_i}$는 $e_i$를 $-e_i$로 보내고 나머지를 그대로 둔다. $\alpha$와 $-\alpha$의 반사는 같다([[root-system|근계]]의 (1)의 (iii)). 따라서 $\Phi(\mathrm{B}_n)$, $\Phi(\mathrm{C}_n)$, $\Phi(\mathrm{D}_n)$의 원소의 반사는 모두 부호 치환이고, $\Phi(\mathrm{A}_n)$의 원소의 반사는 (4)의 $P_\sigma$를 제한한 것이다. 여기서 $\sigma$는 $i$와 $j$를 맞바꾸는 호환이다.

**(1)과 (2).** 먼저 $\Phi$가 네 집합 가운데 하나일 때 생성을 뺀 근계의 조건을 본다. $\Phi$는 유한집합이고 영벡터를 원소로 갖지 않는다. $\alpha \in \Phi$이고 $c\alpha \in \Phi$라 하자. $0$이 아닌 좌표의 개수가 같으므로 $\alpha$와 $c\alpha$는 같은 꼴의 벡터이고, $0$이 아닌 좌표의 절댓값이 같다. 따라서 $c = 1$이거나 $c = -1$이다. 부호 치환은 $\pm e_i \pm e_j$($i < j$) 꼴의 벡터를 그런 꼴로, $\pm e_i$를 그런 꼴로 보내고, 좌표를 치환하는 사상은 $e_i - e_j$($i \ne j$)를 그런 꼴로 보낸다. 그러므로 $\alpha, \beta \in \Phi$이면 $s_\alpha(\beta) \in \Phi$이다. $\Phi$의 원소의 좌표는 모두 정수이다. $\langle \alpha, \alpha \rangle = 2$이면 $n(\beta, \alpha) = \langle \beta, \alpha \rangle$, $\alpha = \pm e_i$이면 $n(\beta, \alpha) = \pm 2\beta_i$, $\alpha = \pm 2e_i$이면 $n(\beta, \alpha) = \pm \beta_i$이므로 모두 정수이다.

이제 (1)에 적은 벡터의 열이 일차독립임을 보인다. 계수를 $c_1, \dots, c_n$이라 하고 일차결합이 영벡터라 하자. $\mathrm{A}$에서는 첫째 좌표가 $c_1$, $2 \le i \le n$에서 $i$번째 좌표가 $c_i - c_{i-1}$이므로 차례로 $c_i = 0$이다. $\mathrm{B}$와 $\mathrm{C}$에서는 $i \le n - 1$번째 좌표가 같은 꼴이므로 $c_1 = \cdots = c_{n-1} = 0$이고, 남는 것은 $c_n e_n$이나 $2c_n e_n$이므로 $c_n = 0$이다. $\mathrm{D}$에서는 $i \le n - 2$번째 좌표에서 $c_1 = \cdots = c_{n-2} = 0$이고, 남은 $c_{n-1}(e_{n-1} - e_n) + c_n(e_{n-1} + e_n) = 0$에서 $c_{n-1} + c_n = 0$이고 $c_n - c_{n-1} = 0$이므로 둘 다 $0$이다.

$\mathbb{R}^n$에서 일차독립인 벡터 $n$개는 기저이다([[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (3)). $e_1 \notin H_n$이므로 [[dimension-of-subspace|부분공간의 차원]]의 (2)와 (3)에 의해 $\dim H_n \le n$이고, $H_n$에 일차독립인 벡터 $n$개가 있으므로 $\dim H_n = n$이며 이들은 $H_n$의 기저이다. 따라서 네 집합은 각각의 공간을 생성하고, 근계이다. 계수는 $n$이다.

(2)에 적은 벡터들이 (1)의 벡터들의 $0$ 이상인 정수 계수 일차결합임을 보인다. $i < j$이면 $e_i - e_j = \alpha_i + \cdots + \alpha_{j-1}$이다.
- $\mathrm{B}$: $e_i = (e_i - e_n) + e_n$이고($i = n$이면 괄호는 $0$이다), $e_i + e_j$는 이런 두 벡터의 합이다.
- $\mathrm{C}$: $2e_i = 2(e_i - e_n) + 2e_n$이고, $i < j$이면 $e_i + e_j = (e_i - e_j) + 2e_j$이다.
- $\mathrm{D}$: $j \le n - 1$이면 $e_j + e_n = (e_j - e_{n-1}) + (e_{n-1} + e_n)$이다. $i < j \le n - 1$이면 $e_i + e_j = (e_i - e_n) + (e_j + e_n)$이다.

네 집합의 모든 원소는 (2)에 적은 벡터이거나 그 부호를 바꾼 것이다. 따라서 (1)의 열은 번호 붙인 밑이고, (2)에 적은 것이 양근 전체이다.

개수를 세자. $\Phi(\mathrm{A}_n)$의 원소는 순서가 있는 두 번호로 정해지므로 $(n+1)n$개이다. $\pm e_i \pm e_j$는 두 번호의 쌍 $\tfrac{1}{2}n(n-1)$개마다 네 개씩이므로 $2n(n-1)$개이고, $\pm e_i$나 $\pm 2e_i$가 $2n$개 더 있으면 $2n^2$개이다.

**(3)** $1 \le i < j \le n - 1$($\mathrm{A}$에서는 $j \le n$)에서 $\langle \alpha_i, \alpha_j \rangle$는 $j = i + 1$이면 $-1$이고 아니면 $0$이다. $\langle \alpha_i, \alpha_i \rangle = 2$이므로 $j = i + 1$일 때 겹수는 $1$이다. 밑의 마지막 원소 $\gamma$를 보자.
- $\mathrm{B}$: $n \ge 2$이면 $\gamma = e_n$은 $\alpha_{n-1}$과의 내적이 $-1$이고 다른 $\alpha_i$와 직교한다. $\langle \gamma, \gamma \rangle = 1$이므로 겹수는 $\tfrac{4 \cdot 1}{2 \cdot 1} = 2$이고 $\alpha_{n-1}$이 길다.
- $\mathrm{C}$: $n \ge 2$이면 $\gamma = 2e_n$은 $\alpha_{n-1}$과의 내적이 $-2$이고 다른 $\alpha_i$와 직교한다. $\langle \gamma, \gamma \rangle = 4$이므로 겹수는 $\tfrac{4 \cdot 4}{2 \cdot 4} = 2$이고 $\gamma$가 길다.
- $\mathrm{D}$: $\gamma = e_{n-1} + e_n$은 $\alpha_{n-1}$과의 내적이 $1 - 1 = 0$이고, $n \ge 3$이면 $\alpha_{n-2}$와의 내적이 $-1$이며, 나머지 $\alpha_i$와 직교한다. $\langle \gamma, \gamma \rangle = 2$이다.

따라서 (i)의 범위에서 딘킨 도형은 표의 도형 그대로이다. (ii)를 보자. 계수가 $1$이면 도형은 점 하나이다. $\Phi(\mathrm{C}_2)$의 도형은 겹수가 $2$이고 $2$에서 $1$로 가는 화살표가 있는 변 하나이므로 $\mathrm{B}_2$와 동형이다. $\Phi(\mathrm{D}_2)$의 도형은 변이 없는 두 점이므로 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 (6)에 의해 기약 성분이 둘이고 각각 $\mathrm{A}_1$형이다. $\Phi(\mathrm{D}_3)$의 도형의 변은 $\{1, 2\}$, $\{1, 3\}$이고 겹수가 $1$이므로 $\mathrm{A}_3$과 동형이다. 표의 도형은 모두 연결되어 있으므로 나머지는 모두 기약이다.

**(4)** $T(e_i) = \eta_i e_{\sigma(i)}$에서 $\sigma(i)$는 $T(e_i)$의 $0$이 아닌 좌표의 번호이고 $\eta_i$는 그 값이므로 하나로 정해진다. $T'(e_i) = \eta'_i e_{\tau(i)}$이면 $T'(T(e_i)) = \eta_i \eta'_{\sigma(i)} e_{\tau(\sigma(i))}$이다. 따라서 부호 치환의 합성은 부호 치환이고, $\eta_i$를 모두 곱한 값은 합성에서 곱해진다. 이 값이 $1$인 것은 부호의 개수가 짝수인 것과 같다. 바일 군의 원소는 근의 반사 몇 개의 곱이다([[weyl-group-of-a-root-system|근계의 바일 군]]의 (1)의 (i)).

(i) $P_\sigma$는 좌표의 합을 바꾸지 않으므로 $H_n$을 $H_n$으로 보낸다. $P_\sigma$의 $H_n$으로의 제한을 $Q_\sigma$라 하자. $P_\sigma P_\tau = P_{\sigma\tau}$이므로 $\sigma$를 $Q_\sigma$로 보내는 함수는 $H_n$에서 자기 자신으로의 전단사들의 군으로 가는 준동형이다. $\sigma$가 $i$와 $j$를 맞바꾸는 호환이면 $Q_\sigma = s_{e_i - e_j}$이다. $S_{n+1}$의 원소는 모두 호환 몇 개의 곱이고([[product-of-transpositions|호환의 곱]]의 (2)), 바일 군의 원소는 $s_{e_i - e_j}$ 몇 개의 곱이므로, 이 준동형의 상은 정확히 바일 군이다. $Q_\sigma = Q_\tau$이면 $i \ne j$인 모든 $i$, $j$에서 $e_{\sigma(i)} - e_{\sigma(j)} = e_{\tau(i)} - e_{\tau(j)}$이고, 좌표가 $1$인 자리를 비교하면 $\sigma(i) = \tau(i)$이다. $n + 1 \ge 2$이므로 모든 $i$에 이런 $j$가 있고 $\sigma = \tau$이다. 따라서 이 준동형은 단사이고, 위수는 [[order-of-symmetric-group|대칭군의 위수]]의 (3)에 의해 $(n+1)!$이다.

(ii) $s_{e_i} = s_{2e_i}$이므로 두 근계의 반사는 같고 바일 군도 같다. 반사는 부호 치환이므로 바일 군의 원소는 모두 부호 치환이다. 거꾸로 $T(e_i) = \eta_i e_{\sigma(i)}$라 하자. $e_i$를 $e_{\sigma(i)}$로 보내는 사상은 $s_{e_i - e_j}$ 몇 개의 곱이고, $\eta_i = -1$인 $i$마다 $s_{e_i}$를 먼저 적용하면 $T$가 되므로 $T$는 바일 군의 원소이다. $\sigma$는 $n!$가지, $\eta$는 [[number-of-functions|함수의 개수]]의 (3)에 의해 $2^n$가지이므로 위수는 $2^n\,n!$이다.

(iii) $s_{e_i - e_j}$의 부호의 개수는 $0$, $s_{e_i + e_j}$의 것은 $2$이므로 바일 군의 원소의 부호의 개수는 짝수이다. 거꾸로 $T$의 부호의 개수가 짝수라 하자. $s_{e_i - e_j}s_{e_i + e_j}$는 $e_i$를 $-e_i$로, $e_j$를 $-e_j$로 보내고 나머지를 그대로 둔다. $\eta_i = -1$인 $i$를 둘씩 짝지어 이 사상들을 먼저 적용하고 $e_i$를 $e_{\sigma(i)}$로 보내는 사상을 적용하면 $T$이다. 따라서 $T$는 바일 군의 원소이다. $\eta_1$의 부호를 바꾸는 것은 부호의 개수가 짝수인 $\eta$와 홀수인 $\eta$ 사이의 전단사이므로 짝수인 것은 $2^{n-1}$가지이고, 위수는 $2^{n-1}\,n!$이다.

**(5)** 적은 식은 (2)의 증명의 식에서 나온다. $\mathrm{A}$는 $e_i - e_j$의 식이다. $\mathrm{B}$에서 $e_1 + e_2 = (e_1 - e_2) + 2e_2$이고 $e_2 = \alpha_2 + \cdots + \alpha_{n-1} + \gamma$이다. $\mathrm{C}$에서 $2e_1 = 2(e_1 - e_n) + \gamma$이다. $\mathrm{D}$에서 $e_1 + e_2 = (e_1 - e_n) + (e_2 - e_{n-1}) + \gamma$이다. 이제 적은 벡터를 $\theta$라 하면 $\theta$는 양근이다. [[irreducible-root-system|기약 근계와 가장 높은 근]]의 (5)에 의해, 밑의 모든 원소 $\alpha$에서 $\theta + \alpha$가 근이 아님을 보이면 된다. $\Phi(\mathrm{B}_1)$에서는 $\theta + e_1 = 2e_1$이 근이 아니다. $\langle \theta, \alpha \rangle \ge 0$이면
$$
\begin{aligned}
&\langle \theta + \alpha, \theta + \alpha \rangle \\
&\quad \ge \langle \theta, \theta \rangle + \langle \alpha, \alpha \rangle > \langle \theta, \theta \rangle
\end{aligned}
$$
이다. 네 집합에서 $\langle \theta, \theta \rangle$는 차례로 $2$, $2$($\mathrm{B}$), $4$($\mathrm{C}$), $2$($\mathrm{D}$)로 근의 길이의 제곱 가운데 가장 크므로 $\theta + \alpha$는 근이 아니다. $\langle \theta, \alpha \rangle \ge 0$인지는 좌표로 본다. $\theta = e_1 - e_{n+1}$이면 $\langle \theta, \alpha_i \rangle$는 $i = 1$이나 $i = n$이면 양수이고 아니면 $0$이다. $\theta = 2e_1$이면 $\alpha_1$(또는 $n = 1$일 때 $\gamma$)과의 내적만 양수이고 나머지는 $0$이다. $\theta = e_1 + e_2$이면 $\alpha_1$과의 내적은 $0$, $n \ge 3$일 때 $\alpha_2$와의 내적은 $1$, $i \ge 3$인 $\alpha_i$와의 내적은 $0$이고, $\gamma$의 좌표는 모두 $0$ 이상이므로 $\langle \theta, \gamma \rangle \ge 0$이다.

**(6)** $\langle \alpha, \alpha \rangle = 2$이면 $\alpha^\vee = \alpha$이다. $(\pm e_i)^\vee = \pm 2e_i$이고 $(\pm 2e_i)^\vee = \pm e_i$이다.
:::

## 예시와 반례

:::example[ℝ³ 에서 본 정육면체]
$\Phi(\mathrm{B}_3)$의 근 $18$개는 중심이 원점이고 꼭짓점이 $(\pm 1, \pm 1, \pm 1)$인 정육면체에서 읽을 수 있습니다. $\pm e_i$ 여섯 개는 면의 중심이고, $\pm e_i \pm e_j$ 열두 개는 모서리의 중점입니다. 바일 군은 위수가 $2^3 \cdot 3! = 48$이고, 좌표를 섞고 부호를 바꾸므로 정육면체를 자기 자신으로 보냅니다.
:::

:::example[계수가 3 인 D 와 A]
$\Phi(\mathrm{D}_3)$의 번호 붙인 밑은 $e_1 - e_2$, $e_2 - e_3$, $e_2 + e_3$입니다. 도형은 $e_1 - e_2$가 가운데인 한 줄이므로, $\Phi(\mathrm{A}_3)$의 밑과 다음처럼 맞추면 동형사상을 얻습니다.
$$
\begin{aligned}
e_1 - e_2 &\to e_2 - e_3, \\
e_2 - e_3 &\to e_1 - e_2, \\
e_2 + e_3 &\to e_3 - e_4
\end{aligned}
$$
왼쪽은 $\mathbb{R}^3$, 오른쪽은 $H_3 \subseteq \mathbb{R}^4$의 벡터입니다. 근의 개수는 $2 \cdot 3 \cdot 2 = 12$와 $3 \cdot 4 = 12$로 같고, 바일 군의 위수도 $2^2 \cdot 3! = 24$와 $4! = 24$로 같습니다.
:::

:::counterexample[두 가지 길이를 한꺼번에]
$\{\pm e_i \pm e_j\}$에 $\pm e_i$와 $\pm 2e_i$를 모두 넣은 집합은 반사로 닫혀 있고 정수 조건도 만족합니다. 그러나 $e_1$과 $2e_1$이 모두 들어 있어 근계의 조건 (ii)를 어깁니다. $\Phi(\mathrm{B}_n)$과 $\Phi(\mathrm{C}_n)$은 둘 가운데 하나만 고른 것입니다.
:::

:::counterexample[바일 군보다 많은 대칭]
$n \ge 2$일 때 좌표 하나의 부호만 바꾸는 사상은 $\Phi(\mathrm{D}_n)$을 자기 자신으로 보내는 근계의 동형사상이지만, 부호의 개수가 $1$이므로 (4)의 (iii)에 의해 바일 군에 속하지 않습니다. 근계를 보존하는 사상이 모두 반사의 곱인 것은 아닙니다. 마지막 좌표의 부호를 바꾸는 사상은 밑의 두 원소 $e_{n-1} - e_n$과 $e_{n-1} + e_n$을 맞바꿉니다.
:::

## 확인 질문

:::check[ℝⁿ 의 D 계열에서 n = 1 을 뺀 까닭은 무엇일까요?]
$n = 1$이면 $i < j$인 두 번호가 없으므로 집합이 공집합입니다. 공집합은 $\{0\}$ 안의 근계이지만 $\mathbb{R}^1$을 생성하지 않으므로 $\mathbb{R}^1$ 안의 근계는 아닙니다. 계수가 $n$이라는 (1)이 깨집니다.
:::

:::check[n ≥ 3 일 때 B 계열과 C 계열은 근의 개수도 바일 군도 같은데 왜 동형이 아닐까요?]
딘킨 도형의 화살표가 반대이고, (3)과 분류에 의해 형이 다릅니다. 근을 세어도 알 수 있습니다. $\Phi(\mathrm{B}_n)$에는 짧은 근이 $2n$개이고 긴 근이 $2n(n-1)$개인데, $\Phi(\mathrm{C}_n)$에서는 거꾸로입니다. $n = 2$이면 두 수가 모두 $4$로 같고, 실제로 동형입니다.
:::
