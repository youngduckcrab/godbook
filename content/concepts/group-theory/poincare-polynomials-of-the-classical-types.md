---
title: 고전형의 푸앵카레 다항식
title_en: Poincaré Polynomials of the Classical Types
aliases: [고전형 콕세터 군의 푸앵카레 다항식, A형 B형 D형의 길이의 분포, 고전형 바일 군의 길이, 이면체군의 길이의 분포, Poincaré polynomials of the types A B D, Poincaré polynomial of the symmetric group, length distribution of classical Weyl groups]
kind: theorem
field: group-theory
msc: ["20F55", "05A15"]
level: undergrad
summary: "A형, B형, D형 콕세터 군과 생성원이 둘인 유한 콕세터 군의 푸앵카레 다항식을 1 + q + q² + … 꼴의 다항식의 곱으로 적는다. 표준기저의 벡터 하나의 궤도를 세어 생성원 하나를 뗀 부분군과 견주고, 이것을 되풀이한다. 위수와 가장 긴 원소의 길이가 여기서 나온다."
requires: [set, mathematical-induction, polynomial-ring, evaluation-homomorphism, degree-of-a-polynomial, standard-basis, standard-inner-product, root-system, classical-root-systems, classification-of-connected-dynkin-diagrams, cartan-matrix-of-a-root-system, reflection-root-system, simple-system-of-a-reflection-root-system, coxeter-matrix-and-coxeter-group, coxeter-system, length-and-positive-roots, exchange-and-deletion-conditions, coxeter-graph, standard-parabolic-subgroup, minimal-coset-representatives, longest-element-of-a-coxeter-group, coxeter-presentation-of-a-finite-reflection-group, closed-chamber-is-a-fundamental-domain, orbit-lengths, poincare-polynomial-of-a-coxeter-group]
proof: full
sources:
  - ref: geck-malle-reflection-groups
    loc: "1.4절 Theorem, p.3; Table 1, p.9; 2.6절 Theorem, p.12; Table 3, p.13"
    checked: original
    note: "출처의 1.4 는 다항식을 (xᵈ − 1)/(x − 1) 꼴의 곱으로 적고, d 의 값은 Table 1 에 Sₙ₊₁, G(d, 1, n), G(e, e, n), G(e, e, 2)의 줄로 나온다. B_n 과 D_n 은 p.13 의 대응표에 따라 G(2, 1, n)과 G(2, 2, n)이다. 이 항목의 (1)–(4)의 g 의 아래 첨자와 같은 수이다. 다만 출처의 다항식은 길이가 아니라 쌍대불변식 대수로 정한 것이다. 이 항목의 인수는 길이를 직접 세어 얻는다. Table 3 의 B_n 은 표 4 인 변이 1 과 2 사이에 있고 D_n 은 1 과 2 가 갈림점 3 에 붙어 있어, 둘 다 번호가 이 항목과 다르다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.7 Invariant Theory and Catalan Numbers, 첫 문단, p.35, Figure 2.7, p.36"
    checked: original
    note: "길이로 정한 다항식이 (qᵈ − 1)/(q − 1) 꼴의 곱이라는 것과 형마다의 d 의 표가 있고, A_n, B_n, D_n, I₂(m)의 줄이 (1)–(4)의 아래 첨자와 같다. 출처는 예에서 관찰되는 사실로 소개하고 d 를 불변다항식의 차수로 설명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 증명의 단계와 예의 수(길이의 분포, 위수, 번갈은 합)를 다시 셈했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계의 푸앵카레 다항식 $\operatorname{Pc}_W(q)$와 $\mathbb{Z}[q]$, $W^I(q)$는 [[poincare-polynomial-of-a-coxeter-group|콕세터 군의 푸앵카레 다항식]], 표가 붙은 그래프와 그 동형, 콕세터 그래프는 [[coxeter-graph|콕세터 그래프]], $\Phi(\mathrm{A}_n)$, $\Phi(\mathrm{B}_n)$, $\Phi(\mathrm{D}_n)$은 [[classical-root-systems|고전형 근계]], 가장 긴 원소 $w_0$은 [[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]]의 것이다. $1$ 이상인 정수 $k$에 대하여
$$
g_k = \sum_{j=0}^{k-1} q^j \in \mathbb{Z}[q]
$$
로 쓴다. $g_1 = 1$, $g_2 = 1 + q$이고 $g_k(1) = k$이다.

**형.** 꼭짓점 집합이 $\{1, \dots, n\}$인 다음 네 가지 표가 붙은 그래프를 생각한다. 따로 적지 않은 변의 표는 $3$이다.

- $\mathrm{A}_n$($n \ge 1$): 변은 $\{i, i+1\}$($1 \le i \le n - 1$)이다.
- $\mathrm{B}_n$($n \ge 2$): 변은 $\{i, i+1\}$($1 \le i \le n - 1$)이고, $\{n - 1, n\}$의 표는 $4$이다.
- $\mathrm{D}_n$($n \ge 4$): 변은 $\{i, i+1\}$($1 \le i \le n - 2$)과 $\{n - 2, n\}$이다.
- $\mathrm{I}_2(m)$($m \ge 5$는 정수, $n = 2$): 변은 $\{1, 2\}$ 하나이고 표는 $m$이다.

콕세터 계의 콕세터 그래프가 이 가운데 $\mathrm{X}$와 동형이면 콕세터 계가 **$\mathrm{X}$형**이라 한다.

다음이 성립한다. $(W; s_1, \dots, s_n)$은 크기가 $n$인 콕세터 행렬의 콕세터 계이다.

1. ($\mathrm{A}_n$형) $n \ge 1$이고 콕세터 계가 $\mathrm{A}_n$형이면 $W$는 유한군이고
   $$
   \operatorname{Pc}_W(q) = g_2g_3 \cdots g_{n+1}
   $$
   이다.
2. ($\mathrm{B}_n$형) $n \ge 2$이고 콕세터 계가 $\mathrm{B}_n$형이면 $W$는 유한군이고
   $$
   \operatorname{Pc}_W(q) = g_2g_4 \cdots g_{2n}
   $$
   이다.
3. ($\mathrm{D}_n$형) $n \ge 4$이고 콕세터 계가 $\mathrm{D}_n$형이면 $W$는 유한군이고
   $$
   \operatorname{Pc}_W(q) = g_2g_4 \cdots g_{2n-2} \cdot g_n
   $$
   이다.
4. (생성원이 둘) $n = 2$이고 $m = m(1, 2)$가 유한하면 $W$는 유한군이고 $\operatorname{Pc}_W(q) = g_2g_m$이다. $m \ge 5$이면 $\mathrm{I}_2(m)$형이다.
5. (위수와 가장 긴 원소의 길이) (1)–(4)에서 $|W|$와 $\operatorname{len}(w_0)$은 다음과 같다.

   | | $\lvert W \rvert$ | $\operatorname{len}(w_0)$ |
   |---|---|---|
   | (1) | ${(n + 1)!}$ | ${n(n + 1)/2}$ |
   | (2) | ${2^n\,n!}$ | $n^2$ |
   | (3) | ${2^{n-1}\,n!}$ | ${n(n - 1)}$ |
   | (4) | $2m$ | $m$ |

6. (한 단계) $n \ge 2$이고 콕세터 계의 콕세터 그래프가 번호까지 위의 $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{D}_n$ 가운데 하나와 같다고 하자. $I = \{2, \dots, n\}$이면 $W^I(q)$는 $\mathrm{A}_n$형에서 $g_{n+1}$, $\mathrm{B}_n$형에서 $g_{2n}$, $\mathrm{D}_n$형에서 $(1 + q^{n-1})g_n$이다.
:::

:::english
For an integer $k\ge1$ put $g_k=\sum_{j=0}^{k-1}q^j\in\mathbb Z[q]$, so that $g_1=1$, $g_2=1+q$ and $g_k(1)=k$. Consider the following labelled graphs on $\{1,\dots,n\}$, where edges have label $3$ unless stated otherwise. $\mathrm A_n$ ($n\ge1$): edges $\{i,i+1\}$ for $1\le i\le n-1$. $\mathrm B_n$ ($n\ge2$): the same edges, with label $4$ on $\{n-1,n\}$. $\mathrm D_n$ ($n\ge4$): edges $\{i,i+1\}$ for $1\le i\le n-2$ and $\{n-2,n\}$. $\mathrm I_2(m)$ ($m\ge5$, $n=2$): one edge $\{1,2\}$ with label $m$. A Coxeter system is of type $\mathrm X$ if its Coxeter graph is isomorphic to $\mathrm X$.

Let $(W;s_1,\dots,s_n)$ be a Coxeter system with Poincaré polynomial $\operatorname{Pc}_W(q)$ and, if $W$ is finite, longest element $w_0$. The following hold.

1. (Type $\mathrm A_n$) If $n\ge1$ and the system is of type $\mathrm A_n$, then $W$ is finite and $\operatorname{Pc}_W(q)=g_2g_3\cdots g_{n+1}$.
2. (Type $\mathrm B_n$) If $n\ge2$ and the system is of type $\mathrm B_n$, then $W$ is finite and $\operatorname{Pc}_W(q)=g_2g_4\cdots g_{2n}$.
3. (Type $\mathrm D_n$) If $n\ge4$ and the system is of type $\mathrm D_n$, then $W$ is finite and $\operatorname{Pc}_W(q)=g_2g_4\cdots g_{2n-2}\cdot g_n$.
4. (Two generators) If $n=2$ and $m=m(1,2)$ is finite, then $W$ is finite and $\operatorname{Pc}_W(q)=g_2g_m$. For $m\ge5$ this is type $\mathrm I_2(m)$.
5. In (1)–(4), $|W|$ is $(n+1)!$, $2^n\,n!$, $2^{n-1}\,n!$ and $2m$ respectively, and $\operatorname{len}(w_0)$ is $n(n+1)/2$, $n^2$, $n(n-1)$ and $m$ respectively.
6. (One step) Let $n\ge2$ and suppose that the Coxeter graph equals $\mathrm A_n$, $\mathrm B_n$ or $\mathrm D_n$ above, including the numbering. For $I=\{2,\dots,n\}$, $W^I(q)$ equals $g_{n+1}$ for type $\mathrm A_n$, $g_{2n}$ for type $\mathrm B_n$, and $(1+q^{n-1})g_n$ for type $\mathrm D_n$.
:::

## 직관

카드 $n + 1$장을 섞는 방법을 세어 봅시다. 첫째 카드가 갈 자리를 고르면 $n + 1$가지이고, 나머지 카드의 자리는 더 작은 같은 문제입니다. 그래서 $(n + 1)!$이 나옵니다. 여기에 길이를 함께 적으면, 첫째 카드를 $i$번째 자리로 보내는 데에는 이웃한 카드를 바꾸는 일이 적어도 $i - 1$번 필요합니다. 자리마다 $q^{i-1}$을 적어 더한 것이 $1 + q + \cdots + q^n$이고, 이것이 다항식의 인수 하나입니다.

$\mathrm{B}_n$형에서는 카드에 앞뒤가 있습니다. 첫째 카드가 갈 수 있는 상태는 자리 $n$개에 앞뒤를 곱한 $2n$가지이고, 걸음의 수는 $0$부터 $2n - 1$까지 하나씩입니다. 맨 끝까지 간 다음 그 자리에서 뒤집히고, 뒤집힌 채로 돌아오는 것입니다. $\mathrm{D}_n$형에서는 뒤집기를 두 장씩만 할 수 있어서, 걸음의 수가 $n - 1$인 상태가 둘 있습니다. 바로 선 채로 맨 끝에 있는 것과, 뒤집혀서 맨 끝에 있는 것입니다. 그래서 인수의 모양이 조금 다릅니다.

## 증명

:::idea
$\pm e_i$ 꼴의 벡터는 몇 개 되지 않으므로, 궤도의 점마다 내적이 음수인 양근을 직접 셀 수 있습니다. 이것이 (6)이고, 푸앵카레 다항식을 매개 부분군으로 나누는 식을 되풀이하면 나머지가 나옵니다.
:::

:::hint
$\mathrm{A}_n$형의 근계는 $\mathbb{R}^{n+1}$ 전체를 생성하지 않습니다. $e_i$에서 모든 좌표가 같은 벡터를 빼면 근과의 내적은 그대로입니다.
:::

:::hint
$(1 + q^{n-1})g_{n-1} = g_{2n-2}$입니다.
:::

:::hint
(4)에서는 $W^{\{1\}}$의 원소가 길이마다 많아야 하나이고, 어떤 길이가 나오면 그보다 짧은 길이도 모두 나온다는 것을 보입니다.
:::

:::proof
**(준비)** $n \ge 2$이고, $\mathrm{D}_n$형에서는 $n \ge 4$라 하자. $\mathrm{A}_n$형, $\mathrm{B}_n$형, $\mathrm{D}_n$형에 따라 $\Phi = \Phi(\mathrm{A}_n)$, $\Phi(\mathrm{B}_n)$, $\Phi(\mathrm{D}_n)$이라 하고 $\Phi$가 생성하는 공간을 $E$라 하자. $E$는 차례로 $H_n$, $\mathbb{R}^n$, $\mathbb{R}^n$이다. 고전형 근계의 (1)의 번호 붙인 밑 $\alpha_1, \dots, \alpha_n$은 단순계이고([[simple-system-of-a-reflection-root-system|단순계와 양근]]의 (4)), $(W(\Phi); s_{\alpha_1}, \dots, s_{\alpha_n})$은 콕세터 계이다([[coxeter-presentation-of-a-finite-reflection-group|유한 반사군의 콕세터 표시]]의 (1)). 고전형 근계의 (3)의 (i)에 의해 이 밑의 딘킨 도형은 번호까지 [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]]의 표의 도형이고, [[coxeter-graph|콕세터 그래프]]의 (4)에 의해 화살표를 버리고 겹수 $1$, $2$를 표 $3$, $4$로 바꾼 것이 이 콕세터 계의 콕세터 그래프이다. 그 표의 변과 진술의 변이 같으므로 이 그래프는 번호까지 진술의 $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{D}_n$이다.

같은 형의 콕세터 계는 콕세터 그래프가 동형이므로, 콕세터 군의 푸앵카레 다항식의 (2)에 의해 $W(\Phi)$와 마찬가지로 유한군이고 푸앵카레 다항식이 같다. 번호까지 진술의 그래프와 같은 콕세터 계끼리는 콕세터 행렬이 같으므로 번호를 지키며 동형이고, $W^I(q)$도 같다. 그러므로 (6)은 $W = W(\Phi)$에 대해서만 보이면 된다.

**(6)** $I = \{2, \dots, n\}$이다. 닫힌 방의 점 $x$를 골라 콕세터 군의 푸앵카레 다항식의 (6)을 쓴다. $\operatorname{N}(y)$는 $\langle y, \beta \rangle < 0$인 양근 $\beta$의 개수이고, 양근은 고전형 근계의 (2)에 있다.

*$\mathrm{A}_n$형.* $f = \tfrac{1}{n+1}(e_1 + \cdots + e_{n+1})$, $x_i = e_i - f$라 하자. $x_i \in H_n$이고, $f$는 $H_n$과 직교하므로 $x_i$와 근의 내적은 $e_i$와 근의 내적과 같다. $\langle x_1, \alpha_1 \rangle = 1$이고 $i \ge 2$이면 $\langle x_1, \alpha_i \rangle = 0$이므로 $x_1$은 닫힌 방에 속하고 $I(x_1) = I$이다. 고전형 근계의 (4)의 (i)에 의해 $W(\Phi)$의 원소는 $x_i$를 $x_{\sigma(i)}$로 보내는 것($\sigma \in S_{n+1}$) 전체이므로 $x_1$의 궤도는 $\{x_1, \dots, x_{n+1}\}$이다. 양근 $e_a - e_b$($a < b$)와 $x_i$의 내적이 음수인 것은 $b = i$일 때이므로 $\operatorname{N}(x_i) = i - 1$이다. 따라서 $W^I(q) = g_{n+1}$이다.

*$\mathrm{B}_n$형과 $\mathrm{D}_n$형.* $x = e_1$이라 하자. $\langle e_1, \alpha_1 \rangle = 1$이고 $i \ge 2$이면 $\langle e_1, \alpha_i \rangle = 0$이므로($n \ge 2$이고, $\mathrm{D}_n$형에서는 $n \ge 4$라 $\alpha_n = e_{n-1} + e_n$에 $e_1$이 나오지 않는다) $e_1$은 닫힌 방에 속하고 $I(e_1) = I$이다. 고전형 근계의 (4)의 (ii), (iii)에 의해 궤도는 $\{\pm e_i : 1 \le i \le n\}$이다. $\mathrm{D}_n$형에서도 $e_1$을 $-e_i$로 보내면서 다른 벡터 하나의 부호를 함께 바꾸면 부호의 개수가 짝수가 되기 때문이다.

$e_i$와의 내적이 음수인 양근은 $e_a - e_i$($a < i$)뿐이므로 $\operatorname{N}(e_i) = i - 1$이다. $-e_i$와의 내적이 음수인 양근은 $e_i$의 계수가 양수인 것이다. $e_i - e_b$와 $e_i + e_b$($b > i$)가 $2(n - i)$개, $e_a + e_i$($a < i$)가 $i - 1$개이고, $\mathrm{B}_n$형에서는 $e_i$가 하나 더 있다. 그러므로 $\operatorname{N}(-e_i)$는 $\mathrm{B}_n$형에서 $2n - i$, $\mathrm{D}_n$형에서 $2n - i - 1$이다. $i$가 $1$부터 $n$까지 움직일 때 $\operatorname{N}(e_i)$는 $0, \dots, n - 1$을 한 번씩, $\operatorname{N}(-e_i)$는 $\mathrm{B}_n$형에서 $n, \dots, 2n - 1$을, $\mathrm{D}_n$형에서 $n - 1, \dots, 2n - 2$를 한 번씩 지난다. 따라서 $W^I(q)$는 $\mathrm{B}_n$형에서 $g_{2n}$, $\mathrm{D}_n$형에서 $g_n + q^{n-1}g_n = (1 + q^{n-1})g_n$이다.

**(1)** $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 1$이면 $W = \{1, s_1\}$이고 $\operatorname{Pc}_W(q) = 1 + q = g_2$이다. $n \ge 2$이고 $n - 1$일 때 성립한다고 하자. 번호를 바꾸어 콕세터 그래프가 번호까지 $\mathrm{A}_n$이라 해도 된다(콕세터 군의 푸앵카레 다항식의 (2)). $I = \{2, \dots, n\}$이면 $W_I$의 콕세터 그래프는 $\{2, \dots, n\}$ 위의 부분에서 번호를 $1$씩 줄인 것이고(표준 매개 부분군의 (1)) $\mathrm{A}_{n-1}$형이다. 콕세터 군의 푸앵카레 다항식의 (3)과 (6), 귀납 가정에 의해
$$
\begin{aligned}
\operatorname{Pc}_W(q) &= W^I(q)\operatorname{Pc}_{W_I}(q) \\
&= g_{n+1} \cdot g_2 \cdots g_n
\end{aligned}
$$
이다.

**(2)** $n = 2$이면 $W_{\{2\}} = \{1, s_2\}$이므로 (6)에 의해 $\operatorname{Pc}_W(q) = g_4g_2$이다. $n \ge 3$이면 $\{2, \dots, n\}$ 위의 부분은 $\mathrm{B}_{n-1}$형이므로 (1)과 같은 귀납법으로 $\operatorname{Pc}_W(q) = g_{2n} \cdot g_2g_4 \cdots g_{2n-2}$이다.

**(3)** $k \ge 1$이면 $g_k + q^kg_k = g_{2k}$이므로 $(1 + q^{n-1})g_{n-1} = g_{2n-2}$이다. $n = 4$이면 $\{2, 3, 4\}$ 위의 부분은 변이 $\{2, 3\}$, $\{2, 4\}$이고 표가 $3$이므로 $\mathrm{A}_3$형이고, (1)과 (6)에 의해
$$
\begin{aligned}
\operatorname{Pc}_W(q) &= (1 + q^3)g_4 \cdot g_2g_3g_4 \\
&= g_2g_4g_6 \cdot g_4
\end{aligned}
$$
이다. $n \ge 5$이고 $n - 1$일 때 성립한다고 하면, $\{2, \dots, n\}$ 위의 부분은 $\mathrm{D}_{n-1}$형이므로
$$
\begin{aligned}
&\operatorname{Pc}_W(q) \\
&\quad = (1 + q^{n-1})g_n \\
&\qquad \cdot g_2g_4 \cdots g_{2n-4} \cdot g_{n-1} \\
&\quad = g_2g_4 \cdots g_{2n-4}\,g_{2n-2} \cdot g_n
\end{aligned}
$$
이다.

**(4)** [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 (5)의 (iii)에 의해 $|W| = 2m$이다. $I = \{1\}$이라 하면 $W_I = \{1, s_1\}$이므로 $|W^I| = m$이고(매개 부분군의 잉여류와 가장 짧은 대표의 (3)) $\operatorname{Pc}_W(q) = W^I(q) \cdot g_2$이다.

$u \in W^I$이고 $k = \operatorname{len}(u) \ge 1$이라 하자. $\operatorname{len}(us_1) > \operatorname{len}(u)$이므로 $u$의 가장 짧은 낱말은 $1$로 끝나지 않고([[exchange-and-deletion-conditions|교환 조건과 삭제 조건]]의 (4)), 가장 짧은 낱말에서 같은 글자가 이웃할 수 없다. 따라서 $u$의 가장 짧은 낱말은 $2$로 끝나고 $1$과 $2$가 번갈아 나오는 길이가 $k$인 낱말 하나뿐이고, $u$는 $k$로 정해진다. 곧 $W^I$에는 길이마다 원소가 많아야 하나 있다. 또 그 낱말의 첫 글자를 $i$라 하고 $u = s_iu'$이라 하면 $\operatorname{len}(u') = k - 1$이다. $u' \notin W^I$라면 $\operatorname{len}(u's_1) = k - 2$이므로 $\operatorname{len}(us_1) \le 1 + (k - 2) = k - 1 < \operatorname{len}(u)$가 되어 모순이다. 따라서 $u' \in W^I$이고, $W^I$에 길이가 $k$인 원소가 있으면 길이가 $k - 1$인 원소도 있다. $W^I$의 원소는 $m$개이므로 그 길이는 $0, 1, \dots, m - 1$이고 $W^I(q) = g_m$이다. $m \ge 5$이면 콕세터 그래프는 표가 $m$인 변 하나로 된 $\mathrm{I}_2(m)$이다.

**(5)** $g_k(1) = k$이므로 $|W| = \operatorname{Pc}_W(1)$은 차례로 $2 \cdot 3 \cdots (n + 1)$, $2 \cdot 4 \cdots 2n = 2^n\,n!$, $2 \cdot 4 \cdots (2n - 2) \cdot n = 2^{n-1}(n - 1)!\,n$, $2m$이다. $g_k$는 차수가 $k - 1$인 모닉 다항식이고 $\operatorname{len}(w_0)$은 $\operatorname{Pc}_W(q)$의 차수이므로(콕세터 군의 푸앵카레 다항식의 (1)의 (i)), 차례로 $1 + 2 + \cdots + n = n(n + 1)/2$, $1 + 3 + \cdots + (2n - 1) = n^2$, $(n - 1)^2 + (n - 1) = n(n - 1)$, $1 + (m - 1) = m$이다.
:::

## 예시와 반례

:::example[정육면체의 대칭]
$\mathrm{B}_3$형의 다항식은 $g_2g_4g_6$이고 위수는 $2 \cdot 4 \cdot 6 = 48$입니다. 펼치면 길이가 $0, 1, \dots, 9$인 원소의 개수가 차례로 $1, 3, 5, 7, 8, 8, 7, 5, 3, 1$입니다. 가장 긴 원소의 길이 $9$는 정육면체의 거울의 수입니다. 좌표 하나의 부호를 바꾸는 거울이 셋, 두 좌표를 맞바꾸거나 부호까지 바꾸어 맞바꾸는 거울이 여섯입니다.
:::

:::example[$\mathrm{D}_4$형]
$g_2g_4g_6g_4$에서 위수는 $2 \cdot 4 \cdot 6 \cdot 4 = 192$이고 가장 긴 원소의 길이는 $1 + 3 + 5 + 3 = 12$입니다. $\Phi(\mathrm{D}_4)$의 근이 $24$개이므로 양근은 $12$개이고, 서로 맞습니다. $n = 3$일 때의 식 $g_2g_4 \cdot g_3$은 $\mathrm{A}_3$형의 다항식과 같습니다. $\Phi(\mathrm{D}_3)$이 $\mathrm{A}_3$형인 것과 맞는 결과입니다.
:::

:::counterexample[위수가 같은 두 형]
위수가 같다고 다항식이 같은 것은 아닙니다. $\mathrm{A}_3$형의 위수는 $24$이고 다항식 $g_2g_3g_4$의 차수는 $6$입니다. $\mathrm{I}_2(12)$형의 위수도 $24$이지만 다항식 $g_2g_{12}$의 차수는 $12$입니다. 앞의 것은 거울이 여섯 장, 뒤의 것은 열두 장입니다.
:::

:::counterexample[인수마다 매개 부분군 찾기]
다항식의 인수 $g_k$가 모두 어떤 $W^I(q)$로 나타나는 것은 아닙니다. $\mathrm{D}_4$형의 다항식에는 $g_6$이 있지만, $W^I(q) = g_6$이라면 $|W_I| = 192/6 = 32$여야 합니다. $I$의 원소가 셋 이하인 매개 부분군의 위수는 $\mathrm{A}_3$형의 $24$ 이하이므로 그런 $I$는 없습니다.
:::

## 확인 질문

:::check[$S_5$에서 역전의 수가 $2$인 순열은 몇 개인가?]
$9$개입니다. 길이가 역전의 수이므로 $g_2g_3g_4g_5$에서 $q^2$의 계수를 봅니다. $g_2, g_3, g_4, g_5$에서 $q$의 지수를 하나씩 골라 합이 $2$가 되게 하는 방법은, $q$를 둘에서 고르는 것이 $6$가지, $q^2$을 $g_3, g_4, g_5$ 가운데 하나에서 고르는 것이 $3$가지입니다.
:::

:::check[$\mathrm{B}_n$형에서 $I = \{2, \dots, n\}$일 때, $W^I$의 길이가 $n$인 원소는 $e_1$을 어떤 벡터로 보내는가?]
$-e_n$입니다. $\operatorname{N}(-e_i) = 2n - i$이므로 $i = n$일 때 $n$입니다. $e_1$에서 $e_n$까지 $n - 1$걸음을 가고 그 자리에서 부호를 바꾸는 한 걸음을 더한 것입니다.
:::
