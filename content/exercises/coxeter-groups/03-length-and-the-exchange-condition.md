---
written_by: Claude
status: reviewed
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "3 The algebra H, 3.1, p.22 — 문제 '글자의 종류별로 세기'와 같은 발상(m 이 홀수인 두 생성원에 같은 값을 주면, 가장 짧은 낱말의 글자마다 준 값의 합이 원소만으로 정해진다). 이 문제는 그 합을 뒤집히는 양근의 개수로 읽는다"
added: 2026-12-29
---

:::exercise[글자 여섯 개짜리 낱말이 뒤집는 양근]
$n = 3$, $m(1, 2) = 4$, $m(2, 3) = 3$, $m(1, 3) = 2$인 콕세터 계에서 $w = s_3 s_1 s_2 s_1 s_3 s_2$라 하자. $x_1\alpha_1 + x_2\alpha_2 + x_3\alpha_3$을 $(x_1, x_2, x_3)$으로 쓴다.

1. 낱말 $3\,1\,2\,1\,3\,2$가 가장 짧은 낱말임을 보이고 $\operatorname{Neg}(w)$를 구하라.
2. $\operatorname{len}(ws_i) < \operatorname{len}(w)$인 $i$를 모두 구하라.
3. $\beta = \sqrt{2}\,\alpha_1 + 2\alpha_2 + \alpha_3$일 때 $\operatorname{len}(ws_\beta)$를 구하라.
:::

:::solution
**1.** $B(\alpha_1, \alpha_2) = -\sqrt{2}/2$, $B(\alpha_2, \alpha_3) = -1/2$, $B(\alpha_1, \alpha_3) = 0$이므로 생성원은 좌표 하나씩만 바꾼다.
$$
\begin{aligned}
s_1 &:\ x_1 \to -x_1 + \sqrt{2}\,x_2, \\
s_2 &:\ x_2 \to -x_2 + \sqrt{2}\,x_1 + x_3, \\
s_3 &:\ x_3 \to -x_3 + x_2
\end{aligned}
$$
낱말의 $j$번째 글자를 $i_j$라 하고 $v_j = s_{i_{j+1}} \cdots s_{i_6}$, $\beta_j = v_j^{-1}\alpha_{i_j}$로 두자. 계산하면
$$
\begin{aligned}
\beta_6 &= \alpha_2 = (0, 1, 0), \\
\beta_5 &= s_2\alpha_3 = (0, 1, 1), \\
\beta_4 &= s_2 s_3\alpha_1 = (1, \sqrt{2}, 0), \\
\beta_3 &= s_2 s_3 s_1\alpha_2 = (\sqrt{2}, 2, 1), \\
\beta_2 &= s_2 s_3 s_1 s_2\alpha_1 = (1, \sqrt{2}, \sqrt{2}), \\
\beta_1 &= s_2 s_3 s_1 s_2 s_1\alpha_3 = (\sqrt{2}, 1, 0)
\end{aligned}
$$
이다. 예를 들어 $\beta_3$은 $\alpha_2 \to (\sqrt{2}, 1, 0) \to (\sqrt{2}, 1, 1) \to (\sqrt{2}, 2, 1)$로 얻는다.

여섯 벡터는 모두 양근이다. [[length-and-positive-roots|길이와 뒤집히는 양근]]의 (2)에 의해 $v_j^{-1}\alpha_{i_j} \in \Phi^+$이면 $\operatorname{len}(s_{i_j}v_j) = \operatorname{len}(v_j) + 1$이므로, 오른쪽 끝부터 글자를 하나씩 붙일 때마다 길이가 $1$씩 늘어 $\operatorname{len}(w) = 6$이다. 낱말은 가장 짧고, 같은 항목의 (4)에 의해 $\operatorname{Neg}(w) = \{\beta_1, \dots, \beta_6\}$이다.

**2.** 길이와 뒤집히는 양근의 (2)에 의해 $\operatorname{len}(ws_i) < \operatorname{len}(w)$인 것은 정확히 $\alpha_i \in \operatorname{Neg}(w)$일 때이다. 1의 목록에 있는 단순근은 $\alpha_2$뿐이므로 $i = 2$ 하나이다.

**3.** $\beta = \beta_3 = v_3^{-1}\alpha_2$이므로 $s_\beta = v_3^{-1}s_2v_3$이고([[root-system-of-a-coxeter-group|콕세터 군의 근]]의 (5)), $w = s_3 s_1 \cdot s_2 \cdot v_3$이므로
$$
\begin{aligned}
ws_\beta &= s_3 s_1 \cdot s_2 v_3 \cdot v_3^{-1}s_2v_3 \\
&= s_3 s_1 v_3 = s_3 s_1 s_1 s_3 s_2 = s_2
\end{aligned}
$$
이다. 셋째 글자를 지운 낱말 $3\,1\,1\,3\,2$의 곱이고, 길이는 $1$이다. 글자는 하나만 지웠지만 길이는 $5$ 줄었다.
:::

:::exercise[세 낱말 가운데 같은 원소]
$n = 3$, $m(1, 2) = 4$, $m(2, 3) = 3$, $m(1, 3) = 2$인 콕세터 계에서 다음 세 낱말의 곱 가운데 같은 것을 모두 찾아라.

- $\mathbf{a} = 2\,1\,2\,1\,3\,2\,3\,1$
- $\mathbf{b} = 1\,2\,3\,1\,2\,1$
- $\mathbf{c} = 2\,1\,2\,3\,2\,1$
:::

:::solution
$\mathbf{a}$와 $\mathbf{b}$의 곱은 같고, $\mathbf{c}$의 곱은 다르다.

땋임 바꾸기는 $1\,2\,1\,2$와 $2\,1\,2\,1$, $2\,3\,2$와 $3\,2\,3$, $1\,3$과 $3\,1$을 서로 바꾸는 것이다. $\mathbf{a}$에서 $3\,2\,3$을 $2\,3\,2$로, 이어서 앞의 네 글자를 바꾸면
$$
\begin{aligned}
\mathbf{a} &\sim 2\,1\,2\,1\,2\,3\,2\,1 \\
&\sim 1\,2\,1\,2\,2\,3\,2\,1
\end{aligned}
$$
이다. 겹글자 $2\,2$를 지우면 $\mathbf{a}' = 1\,2\,1\,3\,2\,1$을 얻는다.

$\mathbf{a}'$에서 땋임 바꾸기를 할 수 있는 자리는 $1\,3$뿐이고, 바꾸면 $1\,2\,3\,1\,2\,1 = \mathbf{b}$이다. $\mathbf{b}$에서 할 수 있는 자리는 $3\,1$뿐이고, 바꾸면 $\mathbf{a}'$으로 돌아온다. 따라서 $\mathbf{a}' \sim \mathbf{l}$인 낱말 $\mathbf{l}$은 $\mathbf{a}'$과 $\mathbf{b}$ 둘뿐이고, 둘 다 이웃한 두 글자가 언제나 다르다. [[word-problem-in-coxeter-groups|콕세터 군의 낱말 문제]]의 (2)에 의해 $\mathbf{a}'$과 $\mathbf{b}$는 가장 짧은 낱말이고, $\mathbf{a}$와 $\mathbf{b}$의 곱은 같으며 그 길이는 $6$이다.

$\mathbf{c}$의 곱이 이것과 같다면 $\mathbf{c}$는 글자가 여섯 개이므로 같은 원소의 가장 짧은 낱말이고, [[matsumoto-theorem|마쓰모토 정리]]의 (2)에 의해 $\mathbf{b} \sim \mathbf{c}$여야 한다. $\mathbf{b} \sim \mathbf{l}$인 낱말은 위의 둘뿐이고 $\mathbf{c}$는 그 가운데 없으므로 곱이 다르다.
:::

:::exercise[길이가 2 인 원소의 개수]
$(W; s_1, \dots, s_n)$이 콕세터 행렬 $M$의 콕세터 계라 하자.

1. 길이가 $2$인 원소의 개수는 $n(n - 1)$에서 $i < j$이고 $m(i, j) = 2$인 쌍 $(i, j)$의 개수를 뺀 것임을 보여라.
2. $n \ge 2$일 때 역전의 수가 $2$인 $\sigma \in S_n$은 몇 개인가?
:::

:::solution
**1.** 길이가 $2$인 원소는 글자가 둘인 낱말 $i\,j$의 곱이다. $i = j$이면 곱이 $1$이므로 $i \ne j$이다. 거꾸로 $i \ne j$이면 $s_i \ne s_j$이므로([[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]]의 (5)) $s_i s_j \ne 1$이고, $s_i s_j$의 길이는 $0$이 아니고 $2$ 이하이며 부호가 $1$이어서 짝수이므로([[length-and-positive-roots|길이와 뒤집히는 양근]]의 (1)) $2$이다. 그러므로 가장 짧은 낱말 가운데 길이가 $2$인 것은 $i \ne j$인 $i\,j$ 전체로 $n(n - 1)$개이다.

[[matsumoto-theorem|마쓰모토 정리]]의 (2)에 의해 두 낱말의 곱이 같은 것은 정확히 땋임 바꾸기로 이어질 때이다. 글자가 둘인 낱말에 할 수 있는 땋임 바꾸기는 $m(i, j) = 2$일 때 $i\,j$를 $j\,i$로 바꾸는 것뿐이다. 따라서 $m(i, j) = 2$인 쌍마다 낱말 둘이 한 원소를 나타내고, 나머지 낱말은 저마다 다른 원소를 나타낸다. 원소의 개수는 $n(n - 1)$에서 그런 쌍의 개수를 뺀 것이다. $n \le 1$이면 $0$개이다.

**2.** [[symmetric-group-as-a-coxeter-group|대칭군의 콕세터 표시]]의 (1)과 (2)에 의해 $S_n$은 생성원이 $n - 1$개인 콕세터 계이고 길이는 역전의 수이다. $m(i, j) = 2$인 쌍은 $1 \le i$, $i + 2 \le j \le n - 1$인 쌍이고, 서로 다른 두 번호의 쌍 $\frac{(n-1)(n-2)}{2}$개에서 이웃한 $n - 2$개를 뺀 $\frac{(n-2)(n-3)}{2}$개이다. 1에 의해 답은
$$
\begin{aligned}
&(n - 1)(n - 2) - \frac{(n - 2)(n - 3)}{2} \\
&\quad = \frac{(n - 2)(n + 1)}{2}
\end{aligned}
$$
이다. $n = 2$이면 $0$, $n = 3$이면 $2$, $n = 4$이면 $5$이다.
:::

:::exercise[앞뒤로 읽어 같은 낱말]
$(W; s_1, \dots, s_n)$이 콕세터 계이고 $t$가 그 반사라 하자. $i_1 \cdots i_k$는 $t$의 가장 짧은 낱말이다.

1. $k$는 홀수임을 보여라.
2. $k = 2j - 1$이라 하면 $i_1 \cdots i_{j-1}\,i_j\,i_{j-1} \cdots i_1$도 $t$의 가장 짧은 낱말임을 보여라. 곧 모든 반사에는 앞에서 읽으나 뒤에서 읽으나 같은 가장 짧은 낱말이 있다.
3. $n = 3$, $m(1, 2) = 4$, $m(2, 3) = 3$, $m(1, 3) = 2$일 때 $s_1 s_3 s_2 s_1 s_3$이 반사임을 보이고, 이 원소에 2를 적용하라.
:::

:::solution
**1.** [[reflections-and-strong-exchange|콕세터 계의 반사와 강한 교환]]의 (1)에 의해 $\varepsilon(t) = -1$이고, [[length-and-positive-roots|길이와 뒤집히는 양근]]의 (1)의 (iii)에 의해 $\varepsilon(t) = (-1)^k$이므로 $k$는 홀수이다.

**2.** $t \cdot t = 1$이고 $\operatorname{len}(1) = 0 < k = \operatorname{len}(t)$이다. 콕세터 계의 반사와 강한 교환의 (3)을 $w = t$에 쓰면, $1$은 $i_1 \cdots i_k$에서 어떤 $l$번째 글자를 지운 낱말의 곱이다. $a = s_{i_1} \cdots s_{i_{l-1}}$, $b = s_{i_{l+1}} \cdots s_{i_k}$로 두면 $ab = 1$, 곧 $b = a^{-1}$이다. 가장 짧은 낱말에서 이웃한 글자 몇 개를 떼어 낸 낱말도 가장 짧으므로(길이와 뒤집히는 양근의 (1)의 (ii)) $\operatorname{len}(a) = l - 1$, $\operatorname{len}(b) = k - l$이고, $\operatorname{len}(a^{-1}) = \operatorname{len}(a)$이므로 $l - 1 = k - l$이다. 따라서 $l = j$이다. 그러면
$$
\begin{aligned}
t &= a\,s_{i_j}\,b = a\,s_{i_j}\,a^{-1} \\
&= s_{i_1} \cdots s_{i_{j-1}}\,s_{i_j}\,s_{i_{j-1}} \cdots s_{i_1}
\end{aligned}
$$
이다. 이 낱말의 길이는 $2j - 1 = k$이므로 $t$의 가장 짧은 낱말이다.

**3.** $s_1 s_3 = s_3 s_1$이므로 $s_1 s_3 s_2 s_1 s_3 = (s_1 s_3)s_2(s_1 s_3)^{-1}$이고, 이것은 생성원의 켤레이므로 반사이다. 낱말 $1\,3\,2\,1\,3$이 가장 짧은지 보자. $(x_1, x_2, x_3)$으로 $x_1\alpha_1 + x_2\alpha_2 + x_3\alpha_3$을 나타내면
$$
\begin{aligned}
s_1\alpha_3 &= (0, 0, 1), \\
s_1 s_3\alpha_2 &= s_1(0, 1, 1) \\
&= (\sqrt{2}, 1, 1), \\
s_1 s_3 s_2\alpha_1 &= s_1 s_3(1, \sqrt{2}, 0) \\
&= s_1(1, \sqrt{2}, \sqrt{2}) \\
&= (1, \sqrt{2}, \sqrt{2}), \\
s_1 s_3 s_2 s_1\alpha_3 &= s_1 s_3 s_2\alpha_3 \\
&= s_1 s_3(0, 1, 1) \\
&= s_1(0, 1, 0) \\
&= (\sqrt{2}, 1, 0)
\end{aligned}
$$
로 모두 양근이다. 길이와 뒤집히는 양근의 (2)에 의해 글자를 붙일 때마다 길이가 늘어 길이는 $5$이다. $j = 3$이므로 2에 의해 $1\,3\,2\,3\,1$도 이 반사의 가장 짧은 낱말이다. 앞에서 읽으나 뒤에서 읽으나 같다.
:::

:::exercise[글자의 종류별로 세기]
$(W; s_1, \dots, s_n)$이 콕세터 행렬 $M$의 콕세터 계이고, $C \subseteq \{1, \dots, n\}$이 다음 조건을 만족한다고 하자: $i \in C$, $j \notin C$이고 $m(i, j)$가 유한하면 $m(i, j)$는 짝수이다. $\Psi_C = \{w\alpha_i : w \in W,\ i \in C\}$로 쓴다.

1. $i \in C$이면 $\chi(s_i) = -1$, $i \notin C$이면 $\chi(s_i) = 1$인 준동형 $\chi : W \to \{1, -1\}$이 있음을 보여라. 근 $\beta$가 $\Psi_C$의 원소인 것은 정확히 $\chi(s_\beta) = -1$일 때임을 보여라.
2. $w \in W$의 가장 짧은 낱말에서 $C$에 속하는 글자는 정확히 $|\operatorname{Neg}(w) \cap \Psi_C|$번 나온다는 것을 보여라. 따라서 이 수는 가장 짧은 낱말을 고르는 것과 상관없다.
3. $n = 3$, $m(1, 2) = 4$, $m(2, 3) = 3$, $m(1, 3) = 2$이면 어떤 가장 짧은 낱말에도 글자 $1$은 많아야 세 번 나온다는 것을 보여라.
:::

:::solution
**1.** $g_i$를 $i \in C$이면 $-1$, 아니면 $1$이라 하자. $g_i^2 = 1$이다. $i < j$이고 $m(i, j)$가 유한할 때, $g_i = g_j$이면 $g_i g_j = 1$이고, $g_i \ne g_j$이면 $g_i g_j = -1$이고 가정에 의해 $m(i, j)$가 짝수이다. 어느 쪽이든 $(g_i g_j)^{m(i,j)} = 1$이므로 [[coxeter-system|콕세터 계]]의 (2)에 의해 $\chi$가 있다.

$\beta = w\alpha_i$이면 [[root-system-of-a-coxeter-group|콕세터 군의 근]]의 (5)에 의해 $s_\beta = ws_iw^{-1}$이고, $\{1, -1\}$이 아벨군이므로 $\chi(s_\beta) = \chi(s_i)$이다. $\beta \in \Psi_C$이면 $\beta = w\alpha_i$인 $i \in C$를 골라 $\chi(s_\beta) = -1$을 얻는다. 거꾸로 $\chi(s_\beta) = -1$이면 $\beta = w\alpha_i$로 쓸 때 $\chi(s_i) = -1$이므로 $i \in C$이고 $\beta \in \Psi_C$이다.

**2.** $i_1 \cdots i_k$가 $w$의 가장 짧은 낱말이면 [[length-and-positive-roots|길이와 뒤집히는 양근]]의 (4)에 의해 $\operatorname{Neg}(w)$는 서로 다른 근
$$
\beta_j = s_{i_k}s_{i_{k-1}} \cdots s_{i_{j+1}}\alpha_{i_j}
$$
($1 \le j \le k$)로 이루어진다. 1의 계산에 의해 $\chi(s_{\beta_j}) = \chi(s_{i_j})$이므로 $\beta_j \in \Psi_C$인 것은 정확히 $i_j \in C$일 때이다. 따라서 $i_j \in C$인 $j$의 개수는 $|\operatorname{Neg}(w) \cap \Psi_C|$이고, 이 수는 $w$만으로 정해진다.

**3.** $C = \{1\}$로 두면 $m(1, 2) = 4$, $m(1, 3) = 2$가 모두 짝수이므로 가정이 성립한다. $\Psi_C$는 $\alpha_1$을 $W$의 원소로 옮긴 것 전체이다.
$$
\begin{aligned}
\gamma_1 &= \alpha_1, \\
\gamma_2 &= \alpha_1 + \sqrt{2}\,\alpha_2, \\
\gamma_3 &= \alpha_1 + \sqrt{2}\,\alpha_2 + \sqrt{2}\,\alpha_3
\end{aligned}
$$
으로 두자. 계산하면 다음과 같다.

| | $\gamma_1$ | $\gamma_2$ | $\gamma_3$ |
|---|---|---|---|
| $s_1$ | $-\gamma_1$ | $\gamma_2$ | $\gamma_3$ |
| $s_2$ | $\gamma_2$ | $\gamma_1$ | $\gamma_3$ |
| $s_3$ | $\gamma_1$ | $\gamma_3$ | $\gamma_2$ |

그러므로 $\{\pm\gamma_1, \pm\gamma_2, \pm\gamma_3\}$은 생성원이 자기 자신으로 보내고, $\Psi_C$는 이 집합에 포함된다. $\Psi_C$의 양근은 많아야 셋이므로 2에 의해 가장 짧은 낱말에 나오는 글자 $1$은 많아야 세 개이다.
:::

:::exercise[교환 조건이 깨지는 곳 찾기]
$S_4$에서 $a = (1\ 2)$, $b = (3\ 4)$, $c = (1\ 3)(2\ 4)$라 하고 $H = \langle \{a, b, c\} \rangle$라 하자.

1. $ab$, $ac$, $bc$의 위수를 구하고 $ac = cb$임을 확인하라.
2. 생성열 $a, b, c$에서 교환 조건과 삭제 조건이 저마다 깨지는 낱말을 하나씩 찾아라.
3. $(H; a, b, c)$는 어떤 콕세터 행렬의 콕세터 계도 아니지만, $(H; a, c)$는 콕세터 계임을 보여라. $|H|$는 얼마인가?
:::

:::solution
**1.** 치환의 곱은 오른쪽 것을 먼저 한다. $ab = (1\ 2)(3\ 4)$의 위수는 $2$이다. $c$는 $1$과 $3$, $2$와 $4$를 맞바꾸므로 $cac^{-1} = (3\ 4) = b$이고, $c^2 = 1$이므로 $cac = b$, 곧 $ac = cb$이다. $ac$는 $1 \to 3 \to 2 \to 4 \to 1$로 보내므로 $ac = (1\ 3\ 2\ 4)$이고 위수는 $4$이다. $bc = cac \cdot c = ca = (ac)^{-1}$이므로 $bc$의 위수도 $4$이다.

**2.** $a$, $b$, $c$는 제곱이 $1$이고 서로 다르며 항등원이 아니다. 길이는 이 셋에 관한 것이다.

*교환 조건.* $w = ac$는 위수가 $4$이므로 항등원도 생성원도 아니고, 길이는 $2$이며 낱말 $a\,c$는 가장 짧다. $cw = cac = b$의 길이는 $1$이어서 $2$ 이하이다. 교환 조건이 성립한다면 $b$는 $a\,c$에서 글자 하나를 지운 낱말의 곱, 곧 $a$이거나 $c$여야 한다. 그렇지 않으므로 교환 조건이 깨진다.

*삭제 조건.* 낱말 $a\,c\,a\,c$의 곱은 $a \cdot cac = ab$이다. $ab$는 항등원이 아니고 생성원 $a = (1\ 2)$, $b = (3\ 4)$, $c = (1\ 3)(2\ 4)$ 가운데 어느 것도 아니므로 길이는 $2$이고, 글자의 수 $4$보다 작다. 두 글자를 지운 낱말의 곱은 $ac$, $ca$, $a^2 = 1$, $c^2 = 1$ 가운데 하나이다. $ac$와 $ca$의 위수는 $4$이고 $ab$의 위수는 $2$이므로 어느 것도 $ab$가 아니다. 삭제 조건이 깨진다.

**3.** [[exchange-condition-characterizes-coxeter-systems|교환 조건은 콕세터 계를 특징짓는다]]의 (2)에 의해, 교환 조건이 깨지므로 $(H; a, b, c)$는 어떤 콕세터 행렬의 콕세터 계도 아니다.

$b = cac$이므로 $H = \langle \{a, c\} \rangle$이다. $a^2 = c^2 = 1$, $(ac)^4 = 1$이므로 $a$, $c$는 크기가 $2$이고 $m(1, 2) = 4$인 콕세터 행렬 $M$의 관계를 지킨다. 그래서 표준 생성원을 $a$, $c$로 보내는 전사 준동형 $W(M) \to H$가 있고, [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 (5)의 (iii)에 의해 $|W(M)| = 8$이므로 $|H| \le 8$이다. 한편 $H$는 $ac$의 거듭제곱 네 개를 원소로 갖는다. 그 가운데 위수가 $2$인 것은 $(ac)^2 = ab$ 하나이고 $a \ne ab$이므로 $a \notin \langle ac \rangle$이다. [[lagrange-theorem|라그랑주 정리]]에 의해 $|H|$는 $4$의 배수이고 $4$보다 크므로 $|H| \ge 8$이다. 따라서 $|H| = 8$이고 위의 준동형은 동형사상이며, [[coxeter-system|콕세터 계]]의 (1)에 의해 $(H; a, c)$는 $M$의 콕세터 계이다.
:::
