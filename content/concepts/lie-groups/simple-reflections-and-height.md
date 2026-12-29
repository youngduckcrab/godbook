---
title: 단순근의 반사와 근의 높이
title_en: Simple Reflections and the Height of a Root
aliases: [단순 반사, 근의 높이, 양근의 합의 절반, 바일 벡터, 단순근을 하나씩 더해 얻는 양근, simple reflection, height of a root, half the sum of the positive roots, Weyl vector]
kind: theorem
field: lie-groups
msc: ["17B22", "20F55"]
level: undergrad
summary: "단순근이 정하는 반사는 그 단순근의 부호만 바꾸고 나머지 양근을 서로 맞바꾼다. 단순근이 아닌 양근은 어떤 단순근을 빼도 여전히 양근이다. 그래서 모든 양근은 단순근을 하나씩 더해 가며 중간에 한 번도 근계를 벗어나지 않고 얻을 수 있고, 더한 횟수가 근의 높이이다."
requires: [root-system, two-roots-in-a-root-system, base-of-a-root-system, group-homomorphism, sum-over-a-finite-set-in-an-abelian-group, mathematical-induction, maximum-of-finite-set]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "21.4절 Positive and simple roots, Corollary 21.19 뒤의 문단 p.108; 22.3절 Length of an element of the Weyl group, Example 22.12, Proposition 22.13 과 증명 p.112; 23.7절 The elements ρ and ρ^∨ p.118"
    checked: original
    note: "높이의 정의는 p.108 의 것이고, 출처는 양근에 대해서만 정한다. Example 22.12 는 (1)의 (ii)를 바일 방을 가르는 초평면의 개수로 얻고, 이 항목은 계수의 부호를 비교해 얻는다. Proposition 22.13 과 그 증명은 (2)와 같다. 출처는 (ρ, α_i^∨) = 1 로 적는다. 예 '이웃한 좌표의 차를 더하기' 의 높이 j − i 는 p.108 에도 있다. 예 '길이가 다른 단순근의 ρ' 는 23.7절의 B_n 의 ρ 에서 n = 2 인 경우이다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "2.2절 Lie algebras of Cartan–Killing type, Remark 2.2.4 p.54, Lemma 2.2.13 과 증명 p.59; 2.3절 The Weyl group, Lemma 2.3.4 (Key Lemma) 와 증명 pp.64–65, Remark 2.3.5 p.65"
    checked: original
    note: "출처는 근계의 공리 대신 카르탕–킬링형 리 대수의 근에 대해 말한다. Lemma 2.2.13 은 (1)의 (i), Lemma 2.3.4 는 (3), Remark 2.3.5 는 (5)에 해당한다. 높이는 Remark 2.2.4 에서 정한다. Lemma 2.3.4 의 증명은 단순근을 뺀 것이 근이라는 것을 Remark 2.2.15 의 근열에서 얻고, 이 항목은 두 근의 내적의 부호에서 얻는다. Remark 2.3.5 는 합의 뒤쪽 부분합이 근이라고 적고, 이 항목은 앞쪽 부분합으로 적는다. 더하는 차례를 뒤집은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
근계, $n(v, \alpha)$, 반사 $s_\alpha$, 근계의 동형사상은 [[root-system|근계]]의 것이고, 밑, 단순근, 근의 계수, 양근 $\Phi^+$, 음근 $\Phi^-$, $\Phi$-정칙, $\Phi^+(t)$는 [[base-of-a-root-system|근계의 밑]]의 것이다. $\Phi$는 유한차원 실내적공간 $E$ 안의 근계이고 $\Delta = \{\alpha_1, \dots, \alpha_\ell\}$은 $\Phi$의 밑이며 $\alpha_i$는 서로 다르다. $s_i = s_{\alpha_i}$로 쓰고, 이것을 $\Delta$에 관한 **단순 반사**(simple reflection)라 한다.

**높이.** $\beta = k_1\alpha_1 + \cdots + k_\ell\alpha_\ell \in \Phi$의 계수의 합
$$
\operatorname{ht}(\beta) = k_1 + \cdots + k_\ell
$$
을 $\beta$의 ($\Delta$에 관한) **높이**(height)라 한다. 높이는 정수이다.

**양근의 합의 절반.** $\rho = \dfrac{1}{2} \displaystyle\sum_{\beta \in \Phi^+} \beta$로 둔다. 오른쪽은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]이다. $\Phi = \emptyset$이면 $\rho = 0_E$이다.

다음이 성립한다. 아래에서 $i$, $j$는 $1$부터 $\ell$까지의 정수이다.

1. (단순 반사가 옮기는 양근) $\beta \in \Phi^+$이고 $\beta \ne \alpha_i$라 하자.
   - (i) $m$이 정수이고 $\beta + m\alpha_i \in \Phi$이면 $\beta + m\alpha_i \in \Phi^+$이다.
   - (ii) $s_i(\beta) \in \Phi^+$이고 $s_i(\beta) \ne \alpha_i$이다. 따라서 $s_i(\Phi^+ - \{\alpha_i\}) = \Phi^+ - \{\alpha_i\}$이고, $s_i$가 음근으로 보내는 양근은 $\alpha_i$뿐이다.
2. ($\rho$의 성질) 모든 $i$에서 $s_i(\rho) = \rho - \alpha_i$이고 $n(\rho, \alpha_i) = 1$이며 $\langle \rho, \alpha_i \rangle > 0$이다. 따라서 $\rho$는 $\Phi$-정칙이고 $\Phi^+(\rho) = \Phi^+$이다.
3. (단순근 빼기) $\beta = k_1\alpha_1 + \cdots + k_\ell\alpha_\ell \in \Phi^+$라 하자.
   - (i) $k_i > 0$이고 $\langle \beta, \alpha_i \rangle > 0$인 $i$가 있다.
   - (ii) $\beta \notin \Delta$이고 $\langle \beta, \alpha_i \rangle > 0$이면, $\beta - \alpha_i \in \Phi^+$이고 $s_i(\beta) \in \Phi^+$이며 $\operatorname{ht}(s_i(\beta)) < \operatorname{ht}(\beta)$이다.
4. (높이의 성질) $\beta, \gamma \in \Phi$라 하자.
   - (i) $\operatorname{ht}(-\beta) = -\operatorname{ht}(\beta)$이고 $\operatorname{ht}(s_i(\beta)) = \operatorname{ht}(\beta) - n(\beta, \alpha_i)$이다. $\beta + \gamma \in \Phi$이면 $\operatorname{ht}(\beta + \gamma) = \operatorname{ht}(\beta) + \operatorname{ht}(\gamma)$이다.
   - (ii) $\beta \in \Phi^+$인 것은 정확히 $\operatorname{ht}(\beta) \ge 1$일 때이고, $\beta \in \Delta$인 것은 정확히 $\operatorname{ht}(\beta) = 1$일 때이다. 높이가 $0$인 근은 없다.
   - (iii) $\varphi$가 $\Phi$에서 근계 $\Phi'$으로의 동형사상이면, 밑 $\varphi(\Delta)$에 관한 $\varphi(\beta)$의 높이는 $\Delta$에 관한 $\beta$의 높이와 같다.
5. (단순근을 하나씩 더하기) $\beta \in \Phi^+$이고 $k = \operatorname{ht}(\beta)$이면, $1$부터 $\ell$까지의 정수의 열 $i_1, \dots, i_k$가 있어 $\beta = \alpha_{i_1} + \cdots + \alpha_{i_k}$이고, $1 \le m \le k$인 모든 $m$에서 $\alpha_{i_1} + \cdots + \alpha_{i_m} \in \Phi^+$이다.
6. (더할 수 있는 단순근) $\beta \in \Phi^+$이고, $\beta + \gamma \in \Phi$인 $\gamma \in \Phi^+$가 있으면, $\beta + \alpha_i \in \Phi$인 $i$가 있다.
:::

:::english
Let $\Phi$ be a root system in a finite-dimensional real inner product space $E$ with base $\Delta=\{\alpha_1,\dots,\alpha_\ell\}$ (the $\alpha_i$ distinct). Put $s_i=s_{\alpha_i}$; these are the **simple reflections**. The **height** of $\beta=k_1\alpha_1+\dots+k_\ell\alpha_\ell\in\Phi$ is the integer $\operatorname{ht}(\beta)=k_1+\dots+k_\ell$. Put $\rho=\frac12\sum_{\beta\in\Phi^+}\beta$ (so $\rho=0$ if $\Phi=\emptyset$).

1. Let $\beta\in\Phi^+$, $\beta\neq\alpha_i$. (i) If $m\in\mathbb{Z}$ and $\beta+m\alpha_i\in\Phi$, then $\beta+m\alpha_i\in\Phi^+$. (ii) $s_i(\beta)\in\Phi^+$ and $s_i(\beta)\ne\alpha_i$. Hence $s_i(\Phi^+-\{\alpha_i\})=\Phi^+-\{\alpha_i\}$, and $\alpha_i$ is the only positive root that $s_i$ sends to a negative root.
2. For all $i$, $s_i(\rho)=\rho-\alpha_i$, $n(\rho,\alpha_i)=1$ and $\langle\rho,\alpha_i\rangle>0$. Hence $\rho$ is $\Phi$-regular and $\Phi^+(\rho)=\Phi^+$.
3. Let $\beta=k_1\alpha_1+\dots+k_\ell\alpha_\ell\in\Phi^+$. (i) There is $i$ with $k_i>0$ and $\langle\beta,\alpha_i\rangle>0$. (ii) If $\beta\notin\Delta$ and $\langle\beta,\alpha_i\rangle>0$, then $\beta-\alpha_i\in\Phi^+$, $s_i(\beta)\in\Phi^+$ and $\operatorname{ht}(s_i(\beta))<\operatorname{ht}(\beta)$.
4. Let $\beta,\gamma\in\Phi$. (i) $\operatorname{ht}(-\beta)=-\operatorname{ht}(\beta)$ and $\operatorname{ht}(s_i(\beta))=\operatorname{ht}(\beta)-n(\beta,\alpha_i)$; if $\beta+\gamma\in\Phi$ then $\operatorname{ht}(\beta+\gamma)=\operatorname{ht}(\beta)+\operatorname{ht}(\gamma)$. (ii) $\beta\in\Phi^+$ iff $\operatorname{ht}(\beta)\ge1$, and $\beta\in\Delta$ iff $\operatorname{ht}(\beta)=1$; no root has height $0$. (iii) If $\varphi$ is an isomorphism from $\Phi$ to a root system $\Phi'$, the height of $\varphi(\beta)$ with respect to $\varphi(\Delta)$ equals the height of $\beta$ with respect to $\Delta$.
5. If $\beta\in\Phi^+$ and $k=\operatorname{ht}(\beta)$, there are $i_1,\dots,i_k\in\{1,\dots,\ell\}$ with $\beta=\alpha_{i_1}+\dots+\alpha_{i_k}$ and $\alpha_{i_1}+\dots+\alpha_{i_m}\in\Phi^+$ for $1\le m\le k$.
6. If $\beta\in\Phi^+$ and $\beta+\gamma\in\Phi$ for some $\gamma\in\Phi^+$, then $\beta+\alpha_i\in\Phi$ for some $i$.
:::

## 직관

단순근 $\alpha_i$의 거울에 양근 $\beta$를 비추면 $\beta$의 계수 가운데 $\alpha_i$의 것만 바뀝니다. $\beta$가 $\alpha_i$ 자신이 아니면 다른 단순근의 계수 가운데 양수인 것이 남아 있습니다. 근의 계수는 부호가 섞일 수 없으므로, 그 양수 하나가 거울에 비친 근도 양근으로 붙들어 둡니다. 그래서 단순 반사는 양근의 집합을 거의 건드리지 않습니다. 딱 하나, $\alpha_i$만 음근이 됩니다.

양근을 모두 더한 것의 절반이 $\rho$입니다. $s_i$는 $\alpha_i$만 뒤집고 나머지는 자리만 바꾸므로 $\rho$에서 꼭 $\alpha_i$ 하나가 줄어듭니다. 이 벡터는 단순근 모두와 예각을 이루는, 가장 공평한 자리에 있습니다.

높이는 단순근을 몇 번 더해야 그 근에 닿는지를 세는 수입니다. (5)는 그 길이 모두 근으로 된 징검다리라고 말합니다. 단순근 하나에서 시작해 한 번에 하나씩 더하는데, 밟는 자리마다 근입니다. 그 까닭은 거꾸로 내려오는 (3)에 있습니다. 단순근이 아닌 양근은 어떤 단순근과 예각을 이루고, 예각을 이루는 두 근은 뺄 수 있기 때문입니다.

## 증명

:::idea
모든 것이 "근의 계수는 부호가 섞이지 않는다"에서 나옵니다. (1)은 $\alpha_i$를 더해도 다른 계수는 그대로라는 관찰이고, (3)은 $\langle \beta, \beta \rangle > 0$을 단순근으로 펼친 것입니다. (6)은 $\gamma$를 되도록 낮게 잡고 (3)으로 더 낮추어 봅니다.
:::

:::hint
$\langle \beta, \beta \rangle = k_1\langle \beta, \alpha_1 \rangle + \cdots + k_\ell\langle \beta, \alpha_\ell \rangle$입니다. 왼쪽이 양수이면 오른쪽에 무엇이 있어야 할까요?
:::

:::hint
(6)에서 $\gamma$가 단순근이 아니라면 $\gamma - \alpha_i \in \Phi^+$인 $\alpha_i$가 있습니다. $\beta + \alpha_i$가 근이 아니라면 $\langle \beta, \alpha_i \rangle$의 부호는 어떨까요? $\beta + \gamma$에서 $\alpha_i$를 뺄 수 있을까요?
:::

:::proof
**(1)** $\beta = k_1\alpha_1 + \cdots + k_\ell\alpha_\ell$이라 하자. $\mathbb{R}\alpha_i$에 속하는 근은 $\alpha_i$와 $-\alpha_i$뿐이고 $\beta$는 $\alpha_i$가 아닌 양근이므로 $\beta \notin \mathbb{R}\alpha_i$이다. 따라서 $k_j > 0$인 $j \ne i$가 있다. $\beta + m\alpha_i$가 근이면 그 $\alpha_j$의 계수는 여전히 $k_j > 0$이므로 $\beta + m\alpha_i$는 음근이 아니고, 양근이다. $s_i(\beta) = \beta - n(\beta, \alpha_i)\alpha_i$는 근이므로 양근이다. $s_i(\beta) = \alpha_i$이면 $\beta = s_i(\alpha_i) = -\alpha_i$가 되어 $\beta \in \Phi^+$에 어긋난다. 그러므로 $s_i$는 $\Phi^+ - \{\alpha_i\}$를 자기 자신 안으로 보내고, $s_i \circ s_i = i_E$이므로 $s_i(\Phi^+ - \{\alpha_i\}) = \Phi^+ - \{\alpha_i\}$이다. $s_i(\alpha_i) = -\alpha_i \in \Phi^-$이다.

**(2)** $\sigma$를 $\Phi^+ - \{\alpha_i\}$의 원소의 합이라 하면 아벨군 값의 유한집합 위의 합의 (7)에 의해 $2\rho = \alpha_i + \sigma$이다. $s_i$는 선형이므로 덧셈군의 [[group-homomorphism|준동형]]이고, 같은 항목의 (5)에 의해 $s_i(\sigma)$는 $\beta \in \Phi^+ - \{\alpha_i\}$에 대한 $s_i(\beta)$의 합이다. (1)에 의해 $s_i$는 $\Phi^+ - \{\alpha_i\}$에서 자기 자신으로의 전단사이므로, 같은 항목의 (3)에 의해 $s_i(\sigma) = \sigma$이다. 따라서 $2s_i(\rho) = -\alpha_i + \sigma = 2\rho - 2\alpha_i$이고 $s_i(\rho) = \rho - \alpha_i$이다. $s_i(\rho) = \rho - n(\rho, \alpha_i)\alpha_i$이고 $\alpha_i \ne 0_E$이므로 $n(\rho, \alpha_i) = 1$이고, $\langle \rho, \alpha_i \rangle = \tfrac{1}{2}\langle \alpha_i, \alpha_i \rangle > 0$이다. 나머지는 근계의 밑의 (3)의 (i)이다.

**(3)** (i) $\beta \ne 0_E$이므로
$$
\begin{aligned}
0 &< \langle \beta, \beta \rangle \\
&= k_1\langle \beta, \alpha_1 \rangle + \cdots + k_\ell\langle \beta, \alpha_\ell \rangle
\end{aligned}
$$
이다. 모든 $k_i$는 $0$ 이상이므로 양수인 항 $k_i\langle \beta, \alpha_i \rangle$가 있고, 그 $i$에서 $k_i > 0$이고 $\langle \beta, \alpha_i \rangle > 0$이다.

(ii) $\beta \notin \Delta$이고 $\beta \in \Phi^+$이므로 $\beta$는 $\alpha_i$도 $-\alpha_i$도 아니다. [[two-roots-in-a-root-system|근계의 두 근]]의 (3)에 의해 $\beta - \alpha_i \in \Phi$이고, (1)에 의해 $\beta - \alpha_i \in \Phi^+$이고 $s_i(\beta) \in \Phi^+$이다. $s_i(\beta)$의 계수의 합은 $\beta$의 계수의 합보다 $n(\beta, \alpha_i)$만큼 작고, $\langle \beta, \alpha_i \rangle > 0$이므로 이 정수는 양수이다.

**(4)** (i)은 계수를 비교하면 나온다. (ii) $\beta \in \Phi^+$이면 계수는 모두 $0$ 이상이고 양수인 것이 있으므로 $\operatorname{ht}(\beta) \ge 1$이고, $\beta \in \Phi^-$이면 $-\beta \in \Phi^+$이므로 $\operatorname{ht}(\beta) \le -1$이다. $\Phi = \Phi^+ \cup \Phi^-$이므로 첫째 주장과 셋째 주장이 나온다. $\operatorname{ht}(\beta) = 1$이면 $\beta \in \Phi^+$이고, 합이 $1$인 $0$ 이상의 정수들은 하나가 $1$이고 나머지가 $0$이므로 $\beta \in \Delta$이다. 거꾸로 단순근의 높이는 $1$이다. (iii) 근계의 밑의 (5)의 증명에서 본 대로 $\varphi$가 선형이므로 $\varphi(\beta)$의 $\varphi(\Delta)$에 관한 계수는 $\beta$의 $\Delta$에 관한 계수와 같다.

**(5)** $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $k = 1$이면 (4)에 의해 $\beta \in \Delta$이고 $\beta = \alpha_{i_1}$이다. $k \ge 1$에서 성립한다고 하고 $\operatorname{ht}(\beta) = k + 1$이라 하자. (4)에 의해 $\beta \notin \Delta$이므로, (3)에 의해 $\beta - \alpha_i \in \Phi^+$인 $i$가 있다. 그 높이는 $k$이므로 귀납 가정의 열 $i_1, \dots, i_k$가 있고, $i_{k+1} = i$를 덧붙이면 된다.

**(6)** $\beta + \gamma \in \Phi$인 $\gamma \in \Phi^+$ 전체는 공집합이 아닌 유한집합이므로 그 가운데 높이가 가장 작은 $\gamma$를 하나 잡는다([[maximum-of-finite-set|유한집합의 최솟값]]). $\gamma \in \Delta$이면 증명이 끝난다. $\gamma \notin \Delta$라 하자. (3)에 의해 $\langle \gamma, \alpha_i \rangle > 0$이고 $\gamma - \alpha_i \in \Phi^+$인 $i$가 있다. 이 $i$에서 $\beta + \alpha_i \in \Phi$임을 보인다. 그렇지 않다고 하자.

$\langle \beta, \alpha_i \rangle \ge 0$이다. $\beta = \alpha_i$이면 분명하고, $\beta \ne \alpha_i$이면 $\beta$는 양근이므로 $-\alpha_i$도 아니고, $\langle \beta, \alpha_i \rangle < 0$이라면 근계의 두 근의 (3)에 의해 $\beta + \alpha_i \in \Phi$이기 때문이다. 따라서 $\langle \beta + \gamma, \alpha_i \rangle > 0$이다. $\beta + \gamma$는 근이고 높이가 $2$ 이상이므로 (4)에 의해 단순근이 아닌 양근이다. (3)의 (ii)에 의해 $\beta + (\gamma - \alpha_i) = (\beta + \gamma) - \alpha_i \in \Phi$이다. $\gamma - \alpha_i$는 $\gamma$보다 높이가 $1$ 작은 양근이므로 $\gamma$를 고른 방법에 어긋난다.
:::

## 예시와 반례

:::example[이웃한 좌표의 차를 더하기]
$n \ge 2$이고 $E$가 좌표의 합이 $0$인 $\mathbb{R}^n$의 벡터 전체일 때, $\Phi = \{e_i - e_j : i \ne j\}$는 $E$ 안의 근계이고 $\alpha_i = e_i - e_{i+1}$($1 \le i \le n - 1$)의 집합은 밑입니다. 양근은 $i < j$인 $e_i - e_j$이고
$$
e_i - e_j = \alpha_i + \alpha_{i+1} + \cdots + \alpha_{j-1}
$$
이므로 높이는 $j - i$입니다. 왼쪽부터 하나씩 더하면 $e_i - e_{i+1}$, $e_i - e_{i+2}$, …가 차례로 나오고 모두 양근입니다. $\alpha_i$의 반사는 $i$째 좌표와 $i + 1$째 좌표를 맞바꾸므로, $i < j$의 순서가 뒤집히는 것은 $e_i - e_{i+1}$ 하나뿐입니다.
:::

:::example[길이가 다른 단순근의 ρ]
$\mathbb{R}^2$의 근계 $\{\pm e_1, \pm e_2, \pm e_1 \pm e_2\}$에서 밑을 $\alpha_1 = e_1 - e_2$, $\alpha_2 = e_2$로 잡으면 양근은 $\alpha_1$, $\alpha_2$, $\alpha_1 + \alpha_2$, $\alpha_1 + 2\alpha_2$이고 높이는 차례로 $1$, $1$, $2$, $3$입니다. 이들의 합의 절반은
$$
\begin{aligned}
\rho &= \tfrac{1}{2}(3\alpha_1 + 4\alpha_2) \\
&= \bigl(\tfrac{3}{2}, \tfrac{1}{2}\bigr)
\end{aligned}
$$
입니다. $n(\rho, \alpha_1) = \tfrac{3}{2} - \tfrac{1}{2} = 1$이고 $n(\rho, \alpha_2) = 2 \cdot \tfrac{1}{2} = 1$입니다.
:::

:::counterexample[단순근이 아닌 양근의 반사]
(1)은 단순근의 반사에 대한 것입니다. 좌표가 셋인 위의 예에서 $\beta = e_1 - e_3$의 반사는 첫째 좌표와 셋째 좌표를 맞바꿉니다. 그러면 $e_1 - e_2$는 $e_3 - e_2$로, $e_2 - e_3$은 $e_2 - e_1$로 갑니다. 세 양근이 모두 음근이 됩니다.
:::

:::counterexample[아무 단순근이나 뺄 수는 없다]
위의 길이가 다른 예에서 $\beta = \alpha_1 + 2\alpha_2 = e_1 + e_2$를 봅시다. $\langle \beta, \alpha_1 \rangle = 0$이고, $\beta - \alpha_1 = 2e_2$는 근이 아닙니다. 계수가 양수라는 것만으로는 뺄 수 있다고 할 수 없습니다. $\langle \beta, \alpha_2 \rangle = 1 > 0$인 $\alpha_2$를 빼면 $\beta - \alpha_2 = e_1$은 근입니다.
:::

## 확인 질문

:::check[높이가 3 인 근이 있으면 높이가 2 인 근도 있을까요?]
있습니다. (5)에서 처음 두 개의 합 $\alpha_{i_1} + \alpha_{i_2}$가 양근이고 그 높이는 $2$입니다. 일반적으로 높이가 $k$인 양근이 있으면 $1$부터 $k$까지의 모든 높이가 나타납니다.
:::

:::check[근의 높이는 밑을 바꾸어도 그대로일까요?]
아닙니다. $\Phi = \{\alpha, -\alpha\}$에서 밑 $\{\alpha\}$에 관한 $\alpha$의 높이는 $1$이고 밑 $\{-\alpha\}$에 관한 높이는 $-1$입니다. 정육각형 모양의 근계에서도 $e_1 - e_3$은 밑 $\{e_1 - e_2, e_2 - e_3\}$에 관해 높이가 $2$이지만, $e_1 - e_3$을 단순근으로 갖는 밑 $\{e_1 - e_3, e_3 - e_2\}$에 관해서는 $1$입니다.
:::
