---
title: 바일 군의 길이와 단순 추이성
title_en: Length in the Weyl Group and Simple Transitivity on Bases
aliases: [바일 군의 길이, 바일 군의 가장 긴 원소, 가장 짧은 표현, 바일 군은 밑에 단순 추이적으로 작용한다, 계수 2 인 근계의 분류, length function on the Weyl group, reduced expression, longest element of the Weyl group, simply transitive action on bases, classification of root systems of rank 2]
kind: theorem
field: lie-groups
msc: ["17B22", "20F55"]
level: undergrad
summary: "바일 군의 원소를 단순 반사의 곱으로 쓸 때 필요한 가장 적은 개수는 그 원소가 음근으로 보내는 양근의 개수와 같다. 그래서 밑을 그대로 두는 원소는 항등사상뿐이고, 바일 군의 위수는 밑의 개수와 같다. 모든 양근을 음근으로 보내는 가장 긴 원소가 하나 있고, 계수 2 인 근계는 동형을 빼고 네 가지이다."
requires: [root-system, two-roots-in-a-root-system, base-of-a-root-system, simple-reflections-and-height, weyl-group-of-a-root-system, standard-inner-product, linear-map-determined-by-basis, order-of-an-element]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "21.3절 Root systems of rank 2, Theorem 21.9 뒤의 문단, Theorem 21.10 과 증명 p.106; 22.3절 Length of an element of the Weyl group, Definition 22.11, Theorem 22.14 와 증명 pp.112–113, Proposition 22.15, Corollary 22.17, Exercise 22.18, Example 22.19 p.113"
    checked: original
    note: "출처는 길이를 두 바일 방을 가르는 초평면의 개수로 정의하고 Theorem 22.14 에서 가장 짧은 표현의 길이와 같음을 보인다. 이 항목은 가장 짧은 표현의 길이로 정의한다. Theorem 22.14 의 증명 첫 문단의 두 글자 지우기가 (1)이다. Proposition 22.15 는 (3)이다. Corollary 22.17 은 (4)이고 그 증명은 Exercise 22.18 로 남겨 두었다. Theorem 21.10 은 이루는 각이 가장 큰 두 근을 골라 (5)의 분류를 얻는다. 이 항목은 밑을 골라 얻고, 네 근계가 실제로 근계인 것도 확인한다. 예 '이웃한 좌표를 바꾸어 정렬하기' 의 가장 긴 원소는 Example 22.19 의, 좌표의 순서를 뒤집는 순열에서 n = 3 인 경우이다. 예 '정육각형과 별 모양을 겹친 근계' 는 Theorem 21.9 뒤의 문단의 G_2 와 두 단순근의 내적과 양근의 목록이 같다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "2.3절 The Weyl group, Example 2.3.10 p.68; 3.2절 Finite root systems, Exercise 3.2.14 pp.132–133; 3.4절 Using computers: CHEVIE and ChevLie, Definition 3.4.3, Remark 3.4.4 p.152, Lemma 3.4.6 과 증명 pp.153–154, Lemma 3.4.9, Proposition 3.4.10 과 증명 pp.155–156, Exercise 3.4.11 p.156"
    checked: original
    note: "길이의 정의는 Definition 3.4.3 과 같다. Proposition 3.4.10 은 (2)의 (i), Lemma 3.4.6 의 (b)는 (2)의 (ii)에 해당한다. 출처는 길이의 홀짝을 행렬식으로 가려 길이가 언제나 1 만큼 바뀜을 보이고, 이 항목은 행렬식을 쓰지 않고 음근으로 가는 양근을 세어 보인다. Exercise 3.4.11 은 (4)이고, Exercise 3.2.14 는 두 단순 반사의 곱의 위수로서 (5)의 (iii)의 뒷부분과 같다. Example 2.3.10 은 G_2 의 단순 반사 둘이 위수 12 인 이면체군을 생성한다는 것과 양근 여섯을 적으며, 예 '정육각형과 별 모양을 겹친 근계' 와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
근계, $n(v, \alpha)$, 반사 $s_\alpha$, 근계의 동형은 [[root-system|근계]]의 것이고, 밑, 양근 $\Phi^+$, 음근 $\Phi^-$, $\Phi$-정칙은 [[base-of-a-root-system|근계의 밑]], 단순 반사는 [[simple-reflections-and-height|단순근의 반사와 근의 높이]], 바일 군 $W(\Phi)$는 [[weyl-group-of-a-root-system|근계의 바일 군]]의 것이다. $\Phi$는 유한차원 실내적공간 $E$ 안의 근계이고 $\Delta = \{\alpha_1, \dots, \alpha_\ell\}$은 $\Phi$의 밑이며 $\alpha_i$는 서로 다르다. $s_i = s_{\alpha_i}$이고, $1$은 $W(\Phi)$의 항등원이다.

**길이.** $w \in W(\Phi)$는 단순 반사 몇 개의 곱 $w = s_{i_1} s_{i_2} \cdots s_{i_k}$($k \ge 0$)로 쓸 수 있다. 이렇게 쓸 수 있는 $k$ 가운데 가장 작은 것을 $w$의 ($\Delta$에 관한) **길이**(length)라 하고 $\operatorname{len}(w)$로 쓴다. $k = \operatorname{len}(w)$인 표현을 $w$의 **가장 짧은 표현**(reduced expression)이라 한다. 또
$$
N(w) = |\{\beta \in \Phi^+ : w(\beta) \in \Phi^-\}|
$$
로 둔다.

다음이 성립한다. 아래에서 $w \in W(\Phi)$이고 $i$는 $1$부터 $\ell$까지의 정수이다.

1. (두 반사 지우기) $k \ge 1$이고 $w = s_{i_1} \cdots s_{i_k}$이며 $(s_{i_1} \cdots s_{i_{k-1}})(\alpha_{i_k}) \in \Phi^-$라 하자. 그러면 $1 \le j \le k - 1$인 $j$가 있어, 이 표현에서 $j$번째와 $k$번째 반사를 지운 곱도 $w$와 같다.
2. (길이의 계산)
   - (i) $\operatorname{len}(w) = N(w)$이다. 따라서 $\operatorname{len}(w) \le |\Phi^+|$이다.
   - (ii) $w(\alpha_i) \in \Phi^+$이면 $\operatorname{len}(w s_i) = \operatorname{len}(w) + 1$이고, $w(\alpha_i) \in \Phi^-$이면 $\operatorname{len}(w s_i) = \operatorname{len}(w) - 1$이다.
   - (iii) $\operatorname{len}(w^{-1}) = \operatorname{len}(w)$이다. $\operatorname{len}(w) = 0$인 것은 정확히 $w = 1$일 때이다.
3. (단순 추이성)
   - (i) $w(\Delta) = \Delta$이면 $w = 1$이다.
   - (ii) $\Delta'$이 $\Phi$의 밑이면 $w(\Delta) = \Delta'$인 $w \in W(\Phi)$가 정확히 하나 있다. 따라서 $W(\Phi)$의 위수는 $\Phi$의 밑의 개수와 같다.
   - (iii) $t \in E$가 $\Phi$-정칙이고 $w(t) = t$이면 $w = 1$이다.
4. (가장 긴 원소) $w_0(\Delta) = -\Delta$인 $w_0 \in W(\Phi)$가 정확히 하나 있다. 이것을 ($\Delta$에 관한) **가장 긴 원소**(longest element)라 한다. $w_0(\Phi^+) = \Phi^-$, $\operatorname{len}(w_0) = |\Phi^+|$, $w_0 w_0 = 1$이고, $w \ne w_0$이면 $\operatorname{len}(w) < \operatorname{len}(w_0)$이다. 또 모든 $i$에서 $w(\alpha_i) \in \Phi^-$이면 $w = w_0$이다.
5. (계수가 2 인 근계) $\ell = 2$라 하고 $\Delta = \{\alpha, \beta\}$, $\langle \alpha, \alpha \rangle \ge \langle \beta, \beta \rangle$라 하자. $m = n(\alpha, \beta)\,n(\beta, \alpha)$로 둔다.
   - (i) $m \in \{0, 1, 2, 3\}$이고 $n(\alpha, \beta) = -m$이다. $m \ge 1$이면 $n(\beta, \alpha) = -1$이고 $\langle \alpha, \alpha \rangle = m\langle \beta, \beta \rangle$이며, $m = 0$이면 $n(\beta, \alpha) = 0$이다. 양근은 정확히 다음과 같다.
     - $m = 0$: $\alpha$, $\beta$
     - $m = 1$: $\alpha$, $\beta$, $\alpha + \beta$
     - $m = 2$: $\alpha$, $\beta$, $\alpha + \beta$, $\alpha + 2\beta$
     - $m = 3$: $\alpha$, $\beta$, $\alpha + \beta$, $\alpha + 2\beta$, $\alpha + 3\beta$, $2\alpha + 3\beta$
   - (ii) $m = 0, 1, 2, 3$인 근계가 모두 있고, 계수가 $2$인 두 근계가 동형인 것은 정확히 $m$이 같을 때이다. 이 근계를 차례로 $\mathrm{A}_1 \times \mathrm{A}_1$형, $\mathrm{A}_2$형, $\mathrm{B}_2$형, $\mathrm{G}_2$형이라 한다.
   - (iii) $|W(\Phi)| = |\Phi|$이고, 이 수는 $m = 0, 1, 2, 3$에서 차례로 $4$, $6$, $8$, $12$이다. $s_\alpha s_\beta$의 [[order-of-an-element|위수]]는 $|\Phi^+|$이고, 이 수는 차례로 $2$, $3$, $4$, $6$이다.
:::

:::english
Let $\Phi$ be a root system in a finite-dimensional real inner product space $E$ with base $\Delta=\{\alpha_1,\dots,\alpha_\ell\}$ (distinct $\alpha_i$), and $s_i=s_{\alpha_i}$. The **length** $\operatorname{len}(w)$ of $w\in W(\Phi)$ (with respect to $\Delta$) is the least $k\ge0$ for which $w=s_{i_1}\cdots s_{i_k}$; an expression with $k=\operatorname{len}(w)$ is **reduced**. Let $N(w)$ be the number of $\beta\in\Phi^+$ with $w(\beta)\in\Phi^-$.

1. (Deletion) If $k\ge1$, $w=s_{i_1}\cdots s_{i_k}$ and $(s_{i_1}\cdots s_{i_{k-1}})(\alpha_{i_k})\in\Phi^-$, then for some $j$ with $1\le j\le k-1$ the product obtained by deleting the $j$th and the $k$th reflections is still $w$.
2. (i) $\operatorname{len}(w)=N(w)$; hence $\operatorname{len}(w)\le|\Phi^+|$. (ii) $\operatorname{len}(ws_i)=\operatorname{len}(w)+1$ if $w(\alpha_i)\in\Phi^+$, and $\operatorname{len}(ws_i)=\operatorname{len}(w)-1$ if $w(\alpha_i)\in\Phi^-$. (iii) $\operatorname{len}(w^{-1})=\operatorname{len}(w)$, and $\operatorname{len}(w)=0$ iff $w=1$.
3. (Simple transitivity) (i) If $w(\Delta)=\Delta$ then $w=1$. (ii) For every base $\Delta'$ there is exactly one $w\in W(\Phi)$ with $w(\Delta)=\Delta'$; so $|W(\Phi)|$ is the number of bases of $\Phi$. (iii) If $t\in E$ is $\Phi$-regular and $w(t)=t$, then $w=1$.
4. (Longest element) There is exactly one $w_0\in W(\Phi)$ with $w_0(\Delta)=-\Delta$, the **longest element**. We have $w_0(\Phi^+)=\Phi^-$, $\operatorname{len}(w_0)=|\Phi^+|$, $w_0w_0=1$, and $\operatorname{len}(w)<\operatorname{len}(w_0)$ for $w\ne w_0$. If $w(\alpha_i)\in\Phi^-$ for all $i$, then $w=w_0$.
5. (Rank 2) Let $\ell=2$, $\Delta=\{\alpha,\beta\}$ with $\langle\alpha,\alpha\rangle\ge\langle\beta,\beta\rangle$, and $m=n(\alpha,\beta)\,n(\beta,\alpha)$. (i) $m\in\{0,1,2,3\}$ and $n(\alpha,\beta)=-m$. If $m\ge1$, then $n(\beta,\alpha)=-1$ and $\langle\alpha,\alpha\rangle=m\langle\beta,\beta\rangle$; if $m=0$, then $n(\beta,\alpha)=0$. The positive roots are $\alpha,\beta$ for $m=0$; $\alpha,\beta,\alpha+\beta$ for $m=1$; $\alpha,\beta,\alpha+\beta,\alpha+2\beta$ for $m=2$; $\alpha,\beta,\alpha+\beta,\alpha+2\beta,\alpha+3\beta,2\alpha+3\beta$ for $m=3$. (ii) All four values of $m$ occur, and two root systems of rank $2$ are isomorphic iff their values of $m$ agree. They are said to be of type $\mathrm{A}_1\times\mathrm{A}_1$, $\mathrm{A}_2$, $\mathrm{B}_2$, $\mathrm{G}_2$ for $m=0,1,2,3$. (iii) $|W(\Phi)|=|\Phi|$, which is $4,6,8,12$ respectively, and the order of $s_\alpha s_\beta$ is $|\Phi^+|$, which is $2,3,4,6$.
:::

## 직관

바일 군의 원소가 근계를 얼마나 많이 섞는지 재는 자가 두 개 있습니다. 하나는 단순 반사를 몇 번 해야 그 움직임이 나오는지이고, 다른 하나는 양근 가운데 몇 개가 음근이 되었는지입니다. 단순 반사 하나는 양근 하나만 뒤집으므로, 반사를 한 번 더 할 때마다 뒤집힌 양근의 수는 꼭 하나 늘거나 하나 줄어듭니다. 줄어든다면 헛걸음을 한 것이고, (1)은 그럴 때 표현에서 반사 두 개를 지울 수 있다고 말합니다. 헛걸음이 없는 표현에서는 두 자가 같은 눈금을 가리킵니다.

카드를 이웃끼리만 바꾸어 정렬하는 일과 같습니다. 필요한 교환의 수는 순서가 뒤집힌 카드 쌍의 수입니다.

두 자가 같다는 사실에서 밑을 그대로 두는 원소는 아무것도 뒤집지 않으므로 길이가 $0$, 곧 항등사상입니다. 그래서 밑 하나를 기준으로 삼으면, 바일 군의 원소와 밑이 하나씩 짝지어집니다. 가장 멀리 있는 밑은 모든 것을 뒤집은 $-\Delta$이고, 그리로 가는 원소가 가장 긴 원소입니다.

계수가 $2$일 때는 거울 두 개만 번갈아 쓰면 됩니다. 같은 거울을 이어서 두 번 쓰면 제자리이기 때문입니다. 두 거울을 번갈아 쓰는 길은 처음 거울을 고르는 방법에 따라 둘이고, 두 길은 가장 긴 원소에서 만납니다.

## 증명

:::idea
(1)은 $\alpha_{i_k}$에 반사를 하나씩 붙여 가며 부호가 바뀌는 자리를 찾는 것입니다. 그 자리의 근은 단순근 $\alpha_{i_j}$일 수밖에 없습니다. (2)는 반사 하나가 $N$을 $1$만큼 바꾼다는 셈과 (1)을 합친 것이고, (3)과 (4)는 (2)에서 바로 나옵니다. (5)에서는 두 반사를 좌표로 써서 닫힌 목록을 만듭니다.
:::

:::hint
$\beta_{k-1} = \alpha_{i_k}$에서 시작해 $\beta_{m-1} = s_{i_m}(\beta_m)$으로 두면 $\beta_{k-1}$은 양근이고 $\beta_0$은 음근입니다. 처음 음근이 되는 자리 바로 앞의 근은 무엇일까요?
:::

:::hint
(2)의 (ii)에서 $\Phi^+$를 $\alpha_i$와 나머지로 나누세요. $s_i$는 나머지를 자기들끼리 섞습니다. $w$와 $ws_i$가 음근으로 보내는 것의 수를 비교해 보세요.
:::

:::hint
(5)에서 $x\alpha + y\beta$를 $(x, y)$로 쓰면 $s_\beta$는 $(x, y)$를 $(x, mx - y)$로 보냅니다. $(1, 0)$과 $(0, 1)$에서 출발해 두 반사로 갈 수 있는 자리를 모두 적어 보세요.
:::

:::proof
**(1)** $0 \le m \le k - 1$에 대하여 $\beta_m = (s_{i_{m+1}} \cdots s_{i_{k-1}})(\alpha_{i_k})$로 두자. $\beta_{k-1} = \alpha_{i_k} \in \Phi^+$이고 가정에 의해 $\beta_0 \in \Phi^-$이며, $1 \le m \le k - 1$이면 $\beta_{m-1} = s_{i_m}(\beta_m)$이다. $\beta_0 \in \Phi^-$이고 $\beta_{k-1} \in \Phi^+$이므로 $k \ge 2$이고, $\beta_{j-1} \in \Phi^-$이고 $1 \le j \le k - 1$인 $j$가 있다. 그런 $j$ 가운데 가장 큰 것을 잡으면 $\beta_j \in \Phi^+$이다. $s_{i_j}$가 양근 $\beta_j$를 음근으로 보내므로 단순근의 반사와 근의 높이의 (1)에 의해 $\beta_j = \alpha_{i_j}$이다.

$u = s_{i_{j+1}} \cdots s_{i_{k-1}}$이라 하면 $u(\alpha_{i_k}) = \alpha_{i_j}$이므로 근계의 바일 군의 (1)의 (iii)에 의해 $u s_{i_k} u^{-1} = s_{i_j}$, 곧 $s_{i_j} u = u s_{i_k}$이다. 따라서
$$
\begin{aligned}
w &= s_{i_1} \cdots s_{i_{j-1}}\,(s_{i_j} u)\,s_{i_k} \\
&= s_{i_1} \cdots s_{i_{j-1}}\,u\,s_{i_k} s_{i_k} \\
&= s_{i_1} \cdots s_{i_{j-1}}\,u
\end{aligned}
$$
이고, 마지막 식은 처음 표현에서 $j$번째와 $k$번째 반사를 지운 것이다.

**(2)** 먼저
$$
N(w s_i) = \begin{cases} N(w) + 1 & (w(\alpha_i) \in \Phi^+) \\ N(w) - 1 & (w(\alpha_i) \in \Phi^-) \end{cases}
$$
임을 보인다. $M = \Phi^+ - \{\alpha_i\}$라 하자. 단순근의 반사와 근의 높이의 (1)에 의해 $s_i$는 $M$에서 $M$으로의 전단사이다. 그래서 $w s_i(\beta) \in \Phi^-$인 $\beta \in M$의 개수는 $w(\gamma) \in \Phi^-$인 $\gamma = s_i(\beta) \in M$의 개수와 같다. 이 수를 $N'$이라 하자. $(w s_i)(\alpha_i) = -w(\alpha_i)$이다. $w(\alpha_i) \in \Phi^+$이면 $N(w) = N'$이고 $N(w s_i) = N' + 1$이며, $w(\alpha_i) \in \Phi^-$이면 $N(w) = N' + 1$이고 $N(w s_i) = N'$이다.

$N(1) = 0$이므로 $w$가 단순 반사 $k$개의 곱이면 $N(w) \le k$이다. 따라서 $N(w) \le \operatorname{len}(w)$이다. 거꾸로 $w = s_{i_1} \cdots s_{i_k}$를 가장 짧은 표현이라 하고 $0 \le m \le k$에서 $v_m = s_{i_1} \cdots s_{i_m}$이라 하자. $1 \le m \le k$이면 $v_{m-1}(\alpha_{i_m}) \in \Phi^+$이다. 그렇지 않으면 (1)에 의해 $v_m$이 단순 반사 $m - 2$개의 곱이 되고, 여기에 $s_{i_{m+1}} \cdots s_{i_k}$를 곱하면 $w$는 $k - 2$개의 곱이 되어 표현이 가장 짧다는 것에 어긋나기 때문이다. 따라서 $N(v_m) = N(v_{m-1}) + 1$이고 $N(w) = N(v_k) = k = \operatorname{len}(w)$이다. 이것이 (i)이고, 위의 식이 (ii)가 된다.

(iii) $w = s_{i_1} \cdots s_{i_k}$이면 $w^{-1} = s_{i_k} \cdots s_{i_1}$이므로 $\operatorname{len}(w^{-1}) \le \operatorname{len}(w)$이고, $w$와 $w^{-1}$의 역할을 바꾸면 등식이 나온다. 단순 반사 $0$개의 곱은 $1$뿐이다.

**(3)** (i) $w(\Delta) = \Delta$이면 양근은 단순근의 $0$ 이상인 정수 계수 일차결합이므로 $w(\Phi^+) \subseteq \Phi^+$이다. 따라서 $\operatorname{len}(w) = N(w) = 0$이고 $w = 1$이다.

(ii) 존재는 근계의 바일 군의 (5)이다. $w(\Delta) = w'(\Delta)$이면 $(w'^{-1}w)(\Delta) = \Delta$이므로 (i)에 의해 $w = w'$이다. 같은 (5)에 의해 $w(\Delta)$는 언제나 밑이므로, $w$를 $w(\Delta)$로 보내는 함수는 $W(\Phi)$에서 $\Phi$의 밑 전체의 집합으로의 전단사이다.

(iii) $\Delta(t)$는 근계의 밑의 (2)의 밑이다. $w$는 $\Phi$를 $\Phi$로 옮기는 직교사상이므로 $\alpha \in \Phi$에서 $\langle t, w(\alpha) \rangle = \langle w(t), w(\alpha) \rangle = \langle t, \alpha \rangle$이다. 따라서 $w(\Phi^+(t)) = \Phi^+(t)$이고, $w$는 선형이므로 두 양근의 합이 아닌 것을 그런 것으로 보내어 $w(\Delta(t)) = \Delta(t)$이다. (i)을 밑 $\Delta(t)$에 쓰면 $w = 1$이다.

**(4)** 근계의 밑의 (4)의 (v)에 의해 $-\Delta$는 밑이고, 그에 관한 양근 전체는 $\Phi^-$이다. (3)에 의해 $w_0(\Delta) = -\Delta$인 $w_0$이 정확히 하나 있고, $w_0(\Phi^+) = \Phi^-$이므로 (2)에 의해 $\operatorname{len}(w_0) = |\Phi^+|$이다. $(w_0 w_0)(\Delta) = -w_0(\Delta) = \Delta$이므로 $w_0 w_0 = 1$이다.

모든 $i$에서 $w(\alpha_i) \in \Phi^-$라 하자. $w(\Delta)$는 밑이고 $-\Delta$에 관한 양근의 집합 $\Phi^-$에 포함되므로 근계의 밑의 (3)의 (iii)에 의해 $w(\Delta) = -\Delta$이고 $w = w_0$이다. 그래서 $w \ne w_0$이면 $w(\alpha_i) \in \Phi^+$인 $i$가 있고, $N(w) < |\Phi^+|$이다.

**(5)** (i) 근계의 밑의 (4)의 (iii)에 의해 $\langle \alpha, \beta \rangle \le 0$이다. [[two-roots-in-a-root-system|근계의 두 근]]의 (1)에 의해 $m \in \{0, 1, 2, 3\}$이고, $m = 0$이면 두 정수는 모두 $0$이다. $m \ge 1$이면 두 정수는 모두 음수이고 같은 항목의 (2)에 의해 $n(\beta, \alpha) = -1$이다. 따라서 $n(\alpha, \beta) = -m$이고 $\langle \alpha, \alpha \rangle = m\langle \beta, \beta \rangle$이다.

$x\alpha + y\beta$를 $(x, y)$로 쓰면
$$
\begin{aligned}
s_\beta(x, y) &= (x, mx - y), \\
s_\alpha(x, y) &= \begin{cases} (y - x, y) & (m \ge 1) \\ (-x, y) & (m = 0) \end{cases}
\end{aligned}
$$
이다. 진술의 목록에 있는 원소의 집합을 $P$라 하자. 두 반사는 $P$의 원소를 다음과 같이 옮긴다.

- 모든 $m$에서 $s_\alpha(1, 0) = (-1, 0)$이고 $s_\beta(0, 1) = (0, -1)$이다.
- $m = 0$이면 $s_\alpha$는 $(0, 1)$을, $s_\beta$는 $(1, 0)$을 그대로 둔다.
- $m = 1$이면 $s_\alpha$는 $(0, 1)$과 $(1, 1)$을, $s_\beta$는 $(1, 0)$과 $(1, 1)$을 맞바꾼다.
- $m = 2$이면 $s_\alpha$는 $(0, 1)$과 $(1, 1)$을 맞바꾸고 $(1, 2)$를 그대로 두며, $s_\beta$는 $(1, 0)$과 $(1, 2)$를 맞바꾸고 $(1, 1)$을 그대로 둔다.
- $m = 3$이면 $s_\alpha$는 $(0, 1)$과 $(1, 1)$을, $(1, 3)$과 $(2, 3)$을 맞바꾸고 $(1, 2)$를 그대로 두며, $s_\beta$는 $(1, 0)$과 $(1, 3)$을, $(1, 1)$과 $(1, 2)$를 맞바꾸고 $(2, 3)$을 그대로 둔다.

따라서 $P \cup (-P)$는 $s_\alpha$와 $s_\beta$로 자기 자신으로 옮겨진다. 또 $P$의 모든 원소는 $(1, 0)$이나 $(0, 1)$에서 출발해 두 반사를 거듭 써서 얻는다. $m = 3$이면 $(1, 0)$, $(1, 3)$, $(2, 3)$과 $(0, 1)$, $(1, 1)$, $(1, 2)$의 차례이고, $m \le 2$이면 반사 한 번 이하로 닿는다. 근계의 바일 군의 (2)와 (3)에 의해 $\Phi$는 $\alpha$와 $\beta$에 $s_\alpha$, $s_\beta$를 거듭 써서 얻는 원소 전체이므로 $\Phi = P \cup (-P)$이다. $P$의 원소는 계수가 $0$ 이상이므로 $\Phi^+ = P$이다.

(ii) $m$이 주어졌을 때 $\mathbb{R}^2$에 [[standard-inner-product|표준내적]]을 주자. $m = 0$이면 $\alpha = e_1$, $\beta = e_2$로 두고, $m \ge 1$이면 $\beta = \sqrt{2}\,e_2$와
$$
\alpha = \sqrt{\tfrac{m(4 - m)}{2}}\,e_1 - \tfrac{m}{\sqrt{2}}\,e_2
$$
로 둔다. $m = 0$이면 $n(\alpha, \beta) = n(\beta, \alpha) = 0$이다. $m \ge 1$이면 $\langle \beta, \beta \rangle = 2$, $\langle \alpha, \beta \rangle = -m$, $\langle \alpha, \alpha \rangle = \tfrac{m(4 - m)}{2} + \tfrac{m^2}{2} = 2m$이므로 $n(\alpha, \beta) = -m$이고 $n(\beta, \alpha) = -1$이다. $\alpha$, $\beta$는 $\mathbb{R}^2$의 기저이다. 위의 목록으로 정한 $P$에 대하여 $\Phi = P \cup (-P)$가 $\mathbb{R}^2$ 안의 근계임을 보인다. 조건 (i)은 분명하다. $P$의 원소 $(x, y)$는 $x$, $y$가 $0$ 이상이고 공약수가 $1$뿐인 정수의 쌍이므로 서로 다른 두 원소는 한 직선 위에 있지 않고, 조건 (ii)가 성립한다. $\gamma \in \Phi$라 하자. 위에서 본 대로 $\Phi$는 $s_\alpha$와 $s_\beta$로 자기 자신으로 옮겨지고, $\gamma = w(\delta)$인 $\delta \in \{\alpha, \beta\}$와 $s_\alpha$, $s_\beta$ 몇 개의 곱 $w$가 있다($-\alpha = s_\alpha(\alpha)$, $-\beta = s_\beta(\beta)$이므로 $-P$의 원소도 그렇다). $w$는 직교사상이므로 근계의 (1)의 (iv)에 의해 $s_\gamma = w s_\delta w^{-1}$이고, 따라서 $s_\gamma(\Phi) = \Phi$이다. 또 $\gamma' \in \Phi$이면 $n(\gamma', \gamma) = n(w^{-1}(\gamma'), \delta)$이고, $w^{-1}(\gamma')$은 $\alpha$, $\beta$의 정수 계수 일차결합이며 $n(\alpha, \delta)$와 $n(\beta, \delta)$는 정수이므로 이 수는 정수이다. 그러므로 $\Phi$는 근계이고, $\{\alpha, \beta\}$는 그 밑이며 그 $m$의 값은 주어진 것이다.

$\Phi$와 $\Phi'$이 계수가 $2$이고 $m$의 값이 같은 근계라 하고, 진술과 같이 고른 밑을 $\{\alpha, \beta\}$, $\{\alpha', \beta'\}$이라 하자. $\alpha$를 $\alpha'$으로, $\beta$를 $\beta'$으로 보내는 선형사상 $\varphi$가 있고([[linear-map-determined-by-basis|기저가 정하는 선형사상]]의 (2)), 기저를 기저로 보내므로 $\varphi$는 벡터공간의 동형사상이다. (i)에 의해 $\varphi(\Phi) = \Phi'$이다. $m \ge 1$이면 $\langle \alpha, \alpha \rangle = m\langle \beta, \beta \rangle$, $2\langle \alpha, \beta \rangle = -m\langle \beta, \beta \rangle$이고 $\alpha'$, $\beta'$에서도 같으므로, $c = \langle \beta', \beta' \rangle / \langle \beta, \beta \rangle$라 하면 모든 $v, v' \in E$에서 $\langle \varphi(v), \varphi(v') \rangle = c\langle v, v' \rangle$이다. 따라서 $\varphi$는 $n$을 보존한다. $m = 0$이면 $\Phi = \{\alpha, -\alpha, \beta, -\beta\}$이고 $\alpha \perp \beta$, $\alpha' \perp \beta'$이므로 두 근의 $n$은 $2$, $-2$, $0$ 가운데 하나이고 $\varphi$가 이를 보존한다. 어느 경우에나 $\varphi$는 근계의 동형사상이다. 거꾸로 두 근계가 동형이면 원소의 개수가 같다. $|\Phi| = 2|P|$는 $m = 0, 1, 2, 3$에서 $4$, $6$, $8$, $12$이므로 $m$이 같다.

(iii) $L = |\Phi^+|$라 하고, $s_\alpha$와 $s_\beta$를 번갈아 늘어놓은 $k$개의 곱을 생각하자. 마지막 반사가 $s_\alpha$인 것을 $a_k$, $s_\beta$인 것을 $b_k$라 하고 $a_0 = b_0 = 1$로 둔다. 같은 단순 반사가 이웃하면 둘을 지울 수 있으므로, $W(\Phi)$의 원소의 가장 짧은 표현은 반사를 번갈아 늘어놓은 것이다. 곧 길이가 $k$인 원소는 $a_k$이거나 $b_k$이다.

$w_0(\alpha)$와 $w_0(\beta)$는 음근이므로 (2)의 (ii)에 의해 $\operatorname{len}(w_0 s_\alpha) = \operatorname{len}(w_0 s_\beta) = L - 1$이다. $w_0 s_\alpha$의 가장 짧은 표현 뒤에 $s_\alpha$를 붙이면 $w_0$의 길이 $L$인 표현이 되므로, $w_0$에는 $s_\alpha$로 끝나는 가장 짧은 표현이 있다. $s_\beta$로 끝나는 것도 있다. 따라서 $a_L = b_L = w_0$이고 두 표현은 모두 가장 짧다. 가장 짧은 표현의 이어진 일부도 가장 짧으므로, $k \le L$이면 $\operatorname{len}(a_k) = \operatorname{len}(b_k) = k$이다. $1 \le k < L$이면 $a_k \ne b_k$이다. $w = a_k = b_k$라면 $\operatorname{len}(w s_\alpha) = \operatorname{len}(w s_\beta) = k - 1$이므로 (2)의 (ii)에 의해 $w(\alpha)$와 $w(\beta)$가 모두 음근이고, (4)에 의해 $w = w_0$이 되어 $k = L$이기 때문이다. $\operatorname{len}(w) \le L$이므로 $W(\Phi)$의 원소는 길이가 $0$인 것 하나, 길이가 $1, \dots, L - 1$인 것 둘씩, 길이가 $L$인 것 하나이고
$$
|W(\Phi)| = 1 + 2(L - 1) + 1 = 2L = |\Phi|
$$
이다.

$k \ge 1$이라 하자. $(s_\alpha s_\beta)^k$는 $s_\alpha$로 시작해 $s_\beta$로 끝나는 $2k$개의 번갈은 곱이다. 이것을 처음 $k$개와 나중 $k$개로 나누면, 나중 $k$개의 곱은 $b_k$이고, 처음 $k$개의 곱의 역원은 순서를 뒤집은 곱, 곧 $s_\alpha$로 끝나는 $a_k$이다. 따라서 $(s_\alpha s_\beta)^k = a_k^{-1} b_k$이고, 이것이 $1$인 것은 정확히 $a_k = b_k$일 때이다. $1 \le k < L$이면 $a_k \ne b_k$이고 $a_L = b_L$이므로 $s_\alpha s_\beta$의 위수는 $L$이다.
:::

## 예시와 반례

:::example[이웃한 좌표를 바꾸어 정렬하기]
$E$가 좌표의 합이 $0$인 $\mathbb{R}^3$의 벡터 전체이고 $\Phi = \{e_i - e_j : i \ne j\}$, $\alpha_1 = e_1 - e_2$, $\alpha_2 = e_2 - e_3$이라 합시다. $s_1$과 $s_2$는 이웃한 두 좌표를 맞바꿉니다. 양근은 셋이고
$$
w_0 = s_1 s_2 s_1 = s_2 s_1 s_2
$$
는 $(x_1, x_2, x_3)$을 $(x_3, x_2, x_1)$로 보내는, 길이가 $3$인 원소입니다. 이 $w_0$은 $e_1 - e_2$를 $e_3 - e_2 = -\alpha_2$로 보냅니다. 그러므로 $w_0(\Delta) = -\Delta$이지만 $w_0$이 $v$를 $-v$로 보내는 사상인 것은 아닙니다.
:::

:::example[정육각형과 별 모양을 겹친 근계]
$\mathbb{R}^3$에서 좌표의 합이 $0$인 평면을 생각하고 $\alpha = (-2, 1, 1)$, $\beta = (1, -1, 0)$으로 둡시다. $\langle \alpha, \alpha \rangle = 6$, $\langle \beta, \beta \rangle = 2$, $\langle \alpha, \beta \rangle = -3$이므로 $m = 3$입니다. 양근은
$$
\begin{aligned}
\alpha &= (-2, 1, 1), \\
\beta &= (1, -1, 0), \\
\alpha + \beta &= (-1, 0, 1), \\
\alpha + 2\beta &= (0, -1, 1), \\
\alpha + 3\beta &= (1, -2, 1), \\
2\alpha + 3\beta &= (-1, -1, 2)
\end{aligned}
$$
입니다. 길이의 제곱이 $6$인 것이 셋, $2$인 것이 셋입니다. $w_0$은 $s_\alpha s_\beta$를 세 번 곱한 것이고, 이 평면에서 $v$를 $-v$로 보냅니다. $\alpha + 2\beta$는 $\alpha$와 수직이므로 $s_\alpha$와 $s_{\alpha + 2\beta}$의 곱이 $v$를 $-v$로 보내고, 이 곱은 $\Delta$를 $-\Delta$로 옮기기 때문입니다.
:::

:::counterexample[정칙이 아닌 벡터를 그대로 두는 원소]
(3)의 (iii)에서 $t$가 $\Phi$-정칙이라는 조건을 뺄 수 없습니다. 근 $\alpha$와 수직인 $t$는 $s_\alpha(t) = t$를 만족하지만 $s_\alpha \ne 1$입니다. $t = 0_E$이면 $W(\Phi)$의 모든 원소가 $t$를 그대로 둡니다.
:::

:::counterexample[가장 짧지 않은 표현]
$w = s_{i_1} \cdots s_{i_k}$에서 이웃한 반사가 모두 다르다고 해서 가장 짧은 표현인 것은 아닙니다. 첫째 예에서 $s_1 s_2 s_1 s_2$는 이웃한 것이 다르지만 $s_2 s_1 s_2 s_2 = s_2 s_1$과 같으므로 길이는 $2$입니다. 지워진 것은 첫째 $s_1$과 마지막 $s_2$로, (1)에서 말한 두 자리입니다.
:::

## 확인 질문

:::check[계수가 0 이거나 1 이면 가장 긴 원소는 무엇일까요?]
$\Phi = \emptyset$이면 $W(\Phi) = \{1\}$이고 $\Delta = \emptyset = -\Delta$이므로 $w_0 = 1$이며 길이는 $0 = |\Phi^+|$입니다. $\Phi = \{\alpha, -\alpha\}$이면 $W(\Phi) = \{1, s_\alpha\}$이고 $w_0 = s_\alpha$, 길이는 $1$입니다.
:::

:::check[B₂형 근계의 밑은 모두 몇 개일까요?]
(3)의 (ii)에 의해 밑의 개수는 $W(\Phi)$의 위수와 같고, (5)의 (iii)에 의해 그것은 $8$입니다.
:::

:::check[바일 군의 원소 w 의 길이가 1 이면 w 는 어떤 원소일까요?]
정의에 의해 $w$는 단순 반사 하나입니다. 단순근이 아닌 양근 $\beta$의 반사 $s_\beta$는 단순 반사가 아니므로 길이가 $1$보다 큽니다. 두 근의 반사가 같으면 그 두 근은 같거나 부호만 다르기 때문입니다.
:::
