---
title: 새비치의 정리
title_en: Savitch's Theorem
aliases: [새비치 정리, 공간 구성 가능, PSPACE = NPSPACE, Savitch theorem, space-constructible function]
kind: theorem
field: computer-science
msc: ["68Q15"]
level: undergrad
summary: 비결정적 기계가 쓰는 공간의 제곱만큼의 공간이 있으면 결정적 기계로 같은 언어를 결정할 수 있다. 배치에서 배치로 가는 길을 한가운데의 배치에서 둘로 나누어 재귀로 찾는다. 따라서 PSPACE 와 NPSPACE 는 같고, NL 의 언어는 로그의 제곱만큼의 공간에서 결정된다.
requires: [space-complexity-classes, iteration-in-bounded-space, nondeterministic-turing-machine, turing-machine, time-and-space-of-a-turing-machine, polynomial-time-binary-arithmetic, codes-of-graphs-and-reachability, reachability-is-nl-complete, formal-language, prime-power-divisors, mathematical-induction]
proof: full
sources:
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:436–441 (platzkonstruierbar), 452–513 (정리와 증명), 525–531 (따름)"
    checked: original
    note: "출처도 공간 구성 가능을 가정하고 증명한다. 출처의 공간 구성 가능은 기계가 정확히 그만큼의 칸을 표시한다는 것이고, 이 항목은 1 을 그만큼 적은 단어를 얻는다는 것이다. 가운데 배치에 대한 재귀는 같다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:28993–28995 (길을 적지 않는 까닭), 28999–29045 (정리와 증명, 구성 가능하지 않은 때), 29103–29130 (풀이 예), 29132–29142 (PSPACE = NPSPACE), 29194–29200 (공간을 다시 쓴다는 주의), 29230–29233, 29240–29242 (연습문제)"
    checked: original
    note: "출처는 끝에서 구성 가능하다는 가정을 없애는 방법도 적는다. 이 항목은 그것을 다루지 않는다. 예시 '네 걸음을 둘로 나누기'는 걸음 수 4 에서 재귀를 따라가는 출처의 연습문제와, 예시 '더미의 높이'는 걸음 수 8 에서 더미의 높이를 구하는 출처의 풀이 예와 같은 발상이다. 반례 '길을 처음부터 따라가며 적으면 공간이 모자란다'는 출처가 증명 앞에 적은 까닭과 같은 내용이다. 반례 '로그 공간에서는 같다는 결론이 나오지 않는다'와 (4)는 출처의 연습문제와 같은 내용이다. 확인 질문 '두 절반의 물음에 드는 칸을 왜 더하지 않을까요?'는 출처의 주의와 같은 내용이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/Space/Savitch.lean:49 (mem_PSPACE_of_recognizesInSpace), 66 (NPSPACE_eq_PSPACE); Complexity/Computability/Complexity/Classes/LogSpace/Savitch.lean:72 (NL_subset_DSPACE_log2_sq)"
    checked: original
    note: "형식적 증명. 멈추지 않는 갈래가 있는 기계에도 쓸 수 있다고 적는다. 더미를 드러내어 재귀를 돌리는 방법이 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수에서 수로 가는 함수 $s$, $\ell(n)$, $\operatorname{DSPACE}(s)$, $\operatorname{NSPACE}(s)$, $\mathsf{NL}$, $\mathsf{PSPACE}$, $\mathsf{NPSPACE}$는 [[space-complexity-classes|공간 복잡도 모임]]의 것이고, $s$-공간 걸음은 [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]]의 것이다. 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 단어 $1^m$은 [[formal-language|언어와 언어의 연산]], $\mathrm{REACH}$는 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 것이다.

**공간 구성 가능.** 함수 $s$가 **공간 구성 가능**(space-constructible)이라는 것은, 모든 $n$에서 $s(n) \ge \ell(n)$이고, 모든 입력 알파벳 $A$에 대하여 $x \in A^*$에서 값이 $1^{s(|x|)}$인 함수가 $A^*$ 위에서 $s$-공간 걸음으로 얻어진다는 것이다.

$s(n)$의 제곱을 $s(n)^2$으로 쓰고, 값이 $s(n)^2$인 함수의 $\operatorname{DSPACE}$를 $\operatorname{DSPACE}(s^2)$으로 쓴다. 다음이 성립한다.

1. (공간 구성 가능한 함수)
   - (i) $s$와 $s'$이 공간 구성 가능이면 $s(n) + s'(n)$과 $s(n) \cdot s'(n)$도 공간 구성 가능이다.
   - (ii) $\ell(n)$과 $n$은 공간 구성 가능이다. $d \ge 1$이면 $\ell(n)^d$과 $n^d$도 공간 구성 가능이다.
2. (새비치의 정리) $s$가 공간 구성 가능이면
   $$
   \operatorname{NSPACE}(s) \subseteq \operatorname{DSPACE}(s^2)
   $$
   이다.
3. (다항 공간) $d \ge 1$이면 $\operatorname{NSPACE}(n^d) \subseteq \operatorname{DSPACE}(n^{2d})$이다. 따라서 $\mathsf{PSPACE} = \mathsf{NPSPACE}$이다. $L \in \mathsf{NPSPACE}$이고 $L \subseteq A^*$이면 $A^* - L \in \mathsf{NPSPACE}$이다.
4. (로그 공간) $\mathsf{NL} \subseteq \operatorname{DSPACE}(\ell^2) \subseteq \operatorname{DSPACE}(n)$이다. 특히 $\mathrm{REACH} \in \operatorname{DSPACE}(\ell^2)$이다.

공간 구성 가능이라는 가정을 없애는 방법은 다루지 않는다.
:::

:::english
Functions $s$ from numbers to numbers, $\ell(n)$, $\operatorname{DSPACE}(s)$, $\operatorname{NSPACE}(s)$, $\mathsf{NL}$, $\mathsf{PSPACE}$, $\mathsf{NPSPACE}$ are as in "space complexity classes", and $s$-space steps as in "iteration and recursion in bounded space". Numbers and input alphabets are as in "time and space of a Turing machine", the word $1^m$ as in "languages and operations on languages", and $\mathrm{REACH}$ as in "codes of graphs and reachability".

**Space-constructible.** A function $s$ is **space-constructible** if $s(n) \ge \ell(n)$ for all $n$, and for every input alphabet $A$ the function with value $1^{s(|x|)}$ at $x \in A^*$ is obtained on $A^*$ by an $s$-space step.

We write $s(n)^2$ for the square of $s(n)$, and $\operatorname{DSPACE}(s^2)$ for $\operatorname{DSPACE}$ of the function with value $s(n)^2$. The following hold.

1. (Space-constructible functions)
   - (i) If $s$ and $s'$ are space-constructible, so are $s(n) + s'(n)$ and $s(n) \cdot s'(n)$.
   - (ii) $\ell(n)$ and $n$ are space-constructible. For $d \ge 1$, so are $\ell(n)^d$ and $n^d$.
2. (Savitch's theorem) If $s$ is space-constructible, then
   $$
   \operatorname{NSPACE}(s) \subseteq \operatorname{DSPACE}(s^2).
   $$
3. (Polynomial space) For $d \ge 1$, $\operatorname{NSPACE}(n^d) \subseteq \operatorname{DSPACE}(n^{2d})$. Hence $\mathsf{PSPACE} = \mathsf{NPSPACE}$. If $L \in \mathsf{NPSPACE}$ and $L \subseteq A^*$, then $A^* - L \in \mathsf{NPSPACE}$.
4. (Logarithmic space) $\mathsf{NL} \subseteq \operatorname{DSPACE}(\ell^2) \subseteq \operatorname{DSPACE}(n)$. In particular $\mathrm{REACH} \in \operatorname{DSPACE}(\ell^2)$.

Ways of removing the assumption of space-constructibility are not treated.
:::

## 직관

서울에서 부산까지 $1024$걸음 안에 갈 수 있는지 알고 싶은데, 지도가 너무 커서 지나온 길을 적을 수 없다고 합시다. 이렇게 물을 수 있습니다. "어떤 중간 지점이 있어서, 서울에서 거기까지 $512$걸음 안에, 거기에서 부산까지 $512$걸음 안에 갈 수 있는가?" 중간 지점의 후보를 하나씩 모두 넣어 봅니다. 후보마다 물음은 절반 크기의 물음 두 개로 바뀝니다. 그 물음도 같은 방법으로 반씩 나누면, 열 번 나눈 뒤에는 "한 걸음에 갈 수 있는가"가 되어 바로 답할 수 있습니다.

메모지에는 무엇을 적어야 할까요? 지금 풀고 있는 물음과, 그 물음을 부른 물음, 그것을 부른 물음이 차례로 쌓입니다. 쌓이는 높이는 반으로 나눈 횟수이므로 $10$입니다. 앞 절반의 물음을 다 풀면 거기에 쓴 메모지를 지우고 뒤 절반의 물음에 다시 씁니다. 그래서 두 물음을 풀지만 메모지는 하나만큼만 듭니다.

비결정적 기계가 $s$칸을 쓰면 놓일 수 있는 배치는 $2^{Cs + C}$개쯤입니다. 수용한다면 그만한 걸음 안에 수용합니다. 걸음 수를 반씩 나누면 $Cs + C$번 만에 한 걸음이 됩니다. 물음 하나를 적는 데 배치 몇 개, 곧 $s$의 상수배만큼의 칸이 듭니다. 높이와 물음 하나의 크기를 곱하면 $s^2$의 상수배입니다. 제곱이 나오는 까닭입니다.

시간은 엄청나게 듭니다. 물음마다 중간 지점의 후보를 모두 넣어 보기 때문입니다. 이 정리는 공간만 셉니다.

다항식의 제곱은 다시 다항식입니다. 그래서 다항 공간에서는 고르는 힘이 아무 이득도 주지 않습니다. 로그 공간에서는 제곱을 하면 $\ell(n)$이 $\ell(n)^2$이 되어 로그 공간을 벗어나므로, $\mathsf{L}$과 $\mathsf{NL}$이 같다는 결론은 나오지 않습니다.

정리에 공간 구성 가능이라는 가정이 있는 것은, 한 물음에 몇 칸을 쓰고 몇 번 나눌지를 기계가 먼저 알아야 하기 때문입니다. $n^d$이나 $\ell(n)$처럼 흔히 쓰는 함수는 이 가정을 만족합니다.

## 증명

:::idea
배치를 길이가 모두 같은 단어로 적는다. 배치 $c$에서 $c'$으로 $2^i$걸음 안에 가는지는, 가운데 배치를 모든 단어에서 찾아 $2^{i-1}$걸음의 물음 둘로 바꾼다. 이것을 깊이가 유계인 재귀에 넣는다.
:::

:::hint
가운데 후보로 배치가 아닌 단어까지 모두 넣어도 된다. 진짜 배치에서 출발하면 갈 수 있는 것은 배치를 적은 단어뿐이다.
:::

:::hint
재귀의 줄 하나에 남은 깊이, 두 끝, 지금 보는 가운데 후보, 앞 절반과 뒤 절반 가운데 어느 쪽을 묻는지를 적는다.
:::

:::hint
비결정적 기계가 수용한다면 배치의 개수보다 적은 걸음으로 수용한다.
:::

:::proof
[[space-complexity-classes|공간 복잡도 모임]]의 번호는 "SC", [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]]의 번호는 "IT"를 붙여 인용한다. IT의 알파벳 $B$는 아래에서 쓰는 글자를 모두 포함하게 잡는다. 지수법칙은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)이다.

**(1)** (i) $s(n) + s'(n) \ge \ell(n)$이다. $\ell(n) \ge 1$이면 $s'(n) \ge 1$이므로 $s(n) s'(n) \ge s(n) \ge \ell(n)$이고, $\ell(n) = 0$이면 $s(n) s'(n) \ge 0 = \ell(n)$이다. $n \ge 1$이면 $\ell(n) \ge 1$이라 $s(n)$과 $s'(n)$은 모두 $s(n) s'(n)$ 이하이다. 따라서 $K = s(0) + s'(0) + 1$로 두면 모든 $n$에서 $s(n)$과 $s'(n)$은 $K \cdot s(n) s'(n) + K$ 이하이다. IT (4)의 (ii)에 의해 $u = 1^{s(|x|)}$과 $g = 1^{s'(|x|)}$은 $s s'$-공간 걸음으로도, $s + s'$-공간 걸음으로도 얻어진다. $ug = 1^{s(|x|) + s'(|x|)}$은 IT (2)의 (i)과 (4)로 얻는다. 곱은 단어 셋 $(u, g, o)$에서 $o = \varepsilon$으로 시작해, $u \ne \varepsilon$인 동안 $u$의 마지막 글자를 지우고 $o$를 $og$로 바꾸는 되풀이로 얻는다. 끝나면 $o = 1^{s(|x|) s'(|x|)}$이다. 도중의 길이는 $s(|x|) + s'(|x|) + s(|x|) s'(|x|)$ 이하이므로 IT (5)의 (ii)에 의해 $s s'$-공간 걸음이다.

(ii) $\ell(n) \ge \ell(n)$이고 SC (1)의 (i)에 의해 $n \ge \ell(n)$이다. $1^{\ell(|x|)}$과 $1^{|x|}$은 IT (7)의 (iv)로 얻는다. 거듭제곱은 (i)과 $d$에 대한 [[mathematical-induction|귀납법]]에서 나온다.

**(2)** $L \in \operatorname{NSPACE}(s)$, $L \subseteq A^*$라 하자. SC (3)의 (iii)에 의해 $C \ge 1$과, $A$ 위의 언어 $L$을 $S(n) = C s(n) + C$칸 안에 수용하는 [[nondeterministic-turing-machine|비결정적 튜링 기계]] $N = (k, \Gamma, Q, q_0, \{q_+, q_-\}, \delta_0, \delta_1)$이 있다. $S(n) \ge 1$이다. $x \in A^*$, $n = |x|$라 하고 $S = S(n)$, $\rho = \ell(n) + 1$로 쓴다.

*배치를 단어로.* $\Sigma$를 $A \cup \{0, 1\}$을 포함하는 입력 알파벳, $\ddagger \in \Sigma$를 $A \cup \{0, 1\}$에 속하지 않는 글자라 하고, $Q$와 $\Gamma$에서 $\Sigma - \{\ddagger\}$로 가는 단사를 하나씩 정해 $q \in Q$와 $a \in \Gamma$의 값을 $\hat{q}$, $\hat{a}$로 쓴다. $\Sigma$를 충분히 크게 잡으면 이런 단사가 있다. $c = (q, \tau, p) \in \mathcal{K}_S(x)$(SC (4))라 하자. $w_1 = \operatorname{bin}_\rho(p_1)$, 곧 길이가 $\rho$이고 이진 표기의 값이 $p_1$인 단어라 한다. $n + 1 \ge 1$과 SC (1)의 (ii)에서 $p_1 \le n + 1 < 2n + 2 \le 2^\rho$이므로 [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 (1)의 (iv)에 의해 있다. $2 \le i \le k$에서
$$
\begin{aligned}
u_i &= \hat{\tau}_i(0) \cdots \hat{\tau}_i(p_i), \\
v_i &= \hat{\tau}_i(S - 1) \cdots \hat{\tau}_i(p_i + 1)
\end{aligned}
$$
로 둔다. $\hat{\tau}_i(j)$는 $\tau_i(j)$에 대응하는 글자이다. $u_i$는 머리가 있는 칸까지, $v_i$는 그 오른쪽을 거꾸로 적은 것이고, $p_i = S - 1$이면 $v_i = \varepsilon$이다. $c$의 부호를
$$
[c] = \hat{q} \ddagger w_1 \ddagger u_2 \ddagger v_2 \ddagger \cdots u_k \ddagger v_k \ddagger
$$
로 정한다. 토막은 $2k$개이고 토막에는 $\ddagger$가 나오지 않는다. 길이는 언제나
$$
T = 1 + \rho + (k - 1) S + 2k
$$
이다. $c$는 $[c]$에서 하나로 정해진다. 테이프 $i \ge 2$의 칸 $j \ge S$는 $\square$이고 테이프 $1$은 $\operatorname{tape}(x)$이기 때문이다.

*토막 내기.* $y \in \Sigma^*$가 $g_1 \ddagger g_2 \ddagger \cdots g_{2k} \ddagger$($g_i$에는 $\ddagger$가 없다) 꼴인지 판정하고 $g_i$를 얻는 것은 모든 $s'$에 대하여 $s'$-공간 걸음이다. $y$의 마지막 글자가 $\ddagger$이면 지우고, 단어 둘 $(y, g)$에서 $g = \varepsilon$으로 시작해 $y \ne \varepsilon$이고 $y$의 마지막 글자가 $\ddagger$가 아닌 동안 그 글자를 $y$에서 지우고 $g$에 붙인다. 두 단어의 길이의 합은 늘지 않으므로 IT (2)와 (5)의 (ii)에 의해 $s'$-공간 걸음이고, 끝나면 $\operatorname{rev}(g)$가 마지막 토막이다. 이것을 $2k$번 하고 $y = \varepsilon$이 남는지 본다. $2k$는 $x$와 $y$에 상관없는 수이므로 IT (4)의 (i)로 잇는다.

*한 걸음.* $a = 0, 1$에 대하여 다음 성질을 갖고 모든 $s'$에 대하여 $s'$-공간 걸음으로 얻어지는 함수 $\sigma_a : A^* \times \Sigma^* \to \Sigma^*$를 만든다.

(가) $c \in \mathcal{K}_S(x)$일 때, $N_a(c) \in \mathcal{K}_S(x)$이면 $\sigma_a(x, [c]) = [N_a(c)]$이고 아니면 $\sigma_a(x, [c]) = \varepsilon$이다.

$y$를 토막 낸다. 꼴이 다르면 값은 $\varepsilon$이다. $g_1$이 $\hat{q}$ 꼴의 한 글자가 아니거나, $g_2 \notin \{0, 1\}^*$이거나, $u_i = g_{2i-1}$의 마지막 글자가 $\hat{a}$ 꼴이 아닌 $i$가 있으면 값은 $\varepsilon$이다. 테이프 $1$에서 읽는 글자는 $g_2 \in \{0\}^*$이면 ${\blacktriangleright}$이고, 아니면 IT (7)의 (v)로 얻은 단어가 한 글자이면 그 글자, $\varepsilon$이면 $\square$이다. 테이프 $i$에서 읽는 글자는 $u_i$의 마지막 글자이다. 상태와 읽은 글자는 유한 가지이므로 경우마다 $\delta_a$의 값 $(q', b, \mu)$를 정해 둔다. $g_1$을 $\hat{q'}$으로 바꾼다. $\mu_1 = 1$이면 $g_2$를 길이를 그대로 두고 값이 $1$ 큰 단어로, $\mu_1 = -1$이면 값이 $1$ 작은 단어로 바꾼다(IT (7)의 (ii)). $g_2 \in \{1\}^*$인데 $\mu_1 = 1$이거나 $g_2 \in \{0\}^*$인데 $\mu_1 = -1$이면 값은 $\varepsilon$이다. $2 \le i \le k$에서 $u_i$의 마지막 글자를 $\hat{b}_i$로 바꾸고, $\mu_i = 1$이면 $v_i$의 마지막 글자를 $u_i$의 끝으로, $\mu_i = -1$이면 $u_i$의 마지막 글자를 $v_i$의 끝으로 옮긴다. 옮길 글자가 없으면 값은 $\varepsilon$이다. 다시 이어 붙인다. IT (2), (7)과 (4)의 (i)에 의해 $s'$-공간 걸음이다.

(가)를 확인하자. $N$은 입력을 고치지 않으므로 $N_a(c)$의 테이프 $1$은 $\operatorname{tape}(x)$이고 그 머리는 $n + 1$ 이하이다. $\mu_1 = 1$이면 $p_1 \le n < 2^\rho - 1$이므로 $w_1 \notin \{1\}^*$이고, $\mu_1 = -1$이면 [[turing-machine|튜링 기계]]의 전이함수의 조건 (가)에 의해 $p_1 \ge 1$이다. 테이프 $i \ge 2$의 머리는 $S$보다 작은 칸에 있으므로 칸 $j \ge S$는 여전히 $\square$이다. $\mu_i = -1$이면 $p_i \ge 1$이고 $u_i$의 길이는 $2$ 이상이다. 그러므로 $N_a(c) \notin \mathcal{K}_S(x)$인 것은 정확히 어떤 $i$에서 $p_i = S - 1$, $\mu_i = 1$일 때이고, 이것은 $v_i = \varepsilon$인데 $\mu_i = 1$일 때이다. $c$가 멈춤 배치이면 $\delta_a$가 아무것도 바꾸지 않으므로 $\sigma_a(x, [c]) = [c]$이다.

*재귀.* $r(n)$과 $T(n)$은 $x$의 길이만으로 정해지는 수이고, $r(n)$은 아래에서 정한다. $a_0, \dots, a_{b-1}$을 $\Sigma$의 원소를 한 번씩 적은 열로 하고 IT (7)의 $\operatorname{tick}$을 쓴다. 줄은 단어 다섯의 열 $z = (e, y, y', g, t)$이고, $Z$는 $x \in A^*$, $e = 1^i$, $0 \le i \le r(|x|)$, $y, y', g \in \Sigma^*$의 길이가 모두 $T(|x|)$, $t \in \{0, 1, 00, 01\}$인 것 전체이다. $e$는 남은 깊이, $g$는 지금 보는 가운데 후보, $t = 00$은 앞 절반을 묻는 중, $t = 01$은 뒤 절반을 묻는 중, $t \in \{0, 1\}$은 답이 정해졌다는 뜻이다. $\kappa$를 다음으로 정한다.
- $t \in \{0, 1\}$이면 $\kappa = t$.
- $t \in \{00, 01\}$이고 $e = \varepsilon$이면, $y'$이 $y$, $\sigma_0(x, y)$, $\sigma_1(x, y)$ 가운데 하나와 같을 때 $\kappa = 1$, 아니면 $\kappa = 0$.
- $t \in \{00, 01\}$이고 $e \ne \varepsilon$이면 $\kappa = \varepsilon$.

$\kappa = \varepsilon$이고 $e = 1^i$일 때, $t = 00$이면
$$
\operatorname{ch} = (1^{i-1}, y, g, a_0^T, 00),
$$
$t = 01$이면
$$
\operatorname{ch} = (1^{i-1}, g, y', a_0^T, 00)
$$
이다. $g \ne a_{b-1}^T$이면 $g^+ = (e, y, y', \operatorname{tick}(g), 00)$으로, $g = a_{b-1}^T$이면 $g^+ = (e, y, y', g, 0)$으로 둔다. 답을 받은 뒤의 줄은 다음과 같다.
- $t = 00$이면 $\operatorname{nx}_0 = g^+$, $\operatorname{nx}_1 = (e, y, y', g, 01)$.
- $t = 01$이면 $\operatorname{nx}_0 = g^+$, $\operatorname{nx}_1 = (e, y, y', g, 1)$.

$\delta(x, z) = |e|$로 둔다. IT (7)의 (i)의 차례에서 $g$가 $j$번째($0 \le j < b^T$)일 때 $\mu(x, z)$를 $t = 00$이면 $2(b^T - j)$, $t = 01$이면 $2(b^T - j) - 1$, $t \in \{0, 1\}$이면 $0$으로 둔다. $\operatorname{ch}$는 $\delta$를 $1$ 줄인다. $\operatorname{nx}_v$는 $\delta$를 그대로 두고 $\mu$를 줄인다. $g^+$에서 $\mu$는 $2(b^T - j) - 2$이거나 $0$이고, $j < b^T$이면 $2(b^T - j) - 1 \ge 1$이기 때문이다. 그러므로 IT (6)의 가정이 성립하고 $\Phi$가 정해진다. $\Phi_i(y, y') = \Phi(x, (1^i, y, y', a_0^T, 00))$으로 쓴다.

(나) $\Phi_0(y, y') = 1$인 것은 $y' \in \{y, \sigma_0(x, y), \sigma_1(x, y)\}$인 것과 같다. $i \ge 1$이면, $\Phi_i(y, y') = 1$인 것은 정확히 $\Phi_{i-1}(y, g) = 1$이고 $\Phi_{i-1}(g, y') = 1$인 길이 $T$의 $g \in \Sigma^*$가 있을 때이다.

앞의 말은 $\kappa$의 정의이다. 뒤의 말을 위해, $t = 00$이고 $g$가 $j$번째인 줄에서 $\Phi$의 값이 $1$인 것은 정확히 $j$번째나 그 뒤의 단어 $g'$ 가운데 두 조건을 만족하는 것이 있을 때임을 $b^T - j$에 대한 귀납법으로 보인다. 그 줄에서 $\operatorname{ch}$의 값은 $\Phi_{i-1}(y, g)$이다. $0$이면 $g^+$로 가고, $1$이면 $t = 01$인 줄로 가서 $\Phi_{i-1}(g, y')$을 물어 $1$이면 답이 $1$, $0$이면 $g^+$로 간다. 곧 $g$가 두 조건을 만족하면 값이 $1$이고, 아니면 $g^+$의 값이다. $g^+$는 $j + 1$번째 단어의 줄이거나, $g$가 마지막일 때 답이 $0$인 줄이다. $j = 0$으로 두면 IT (7)의 (i)에 의해 (나)이다.

*재귀의 뜻.* $c, c' \in \mathcal{K}_S(x)$라 하자. $c_0 = c$, $c_h = c'$이고 $c_1, \dots, c_h$가 모두 $\mathcal{K}_S(x)$의 원소이며 $c_{j}$가 $N_0(c_{j-1})$이나 $N_1(c_{j-1})$인 열이 있으면, $c$에서 $c'$으로 $h$걸음에 간다고 하자.

(다) $c \in \mathcal{K}_S(x)$, $i \le r(n)$이고 $y' \in \Sigma^*$의 길이가 $T$라 하자. $\Phi_i([c], y') = 1$인 것은 정확히, $y' = [c']$이고 $c$에서 $c'$으로 $2^i$ 이하의 걸음에 가는 $c' \in \mathcal{K}_S(x)$가 있을 때이다.

$i$에 대한 귀납법을 쓴다. $i = 0$이면 (가)와 (나)이다. $T \ge 1$이므로 $y' \ne \varepsilon$이다. $i \ge 1$이라 하자. $\Phi_i([c], y') = 1$이면 (나)의 $g$가 있다. $\Phi_{i-1}([c], g) = 1$이므로 귀납 가정에 의해 $g = [c'']$이고 $c$에서 $c''$으로 $2^{i-1}$ 이하의 걸음에 간다. 이제 $c''$에 귀납 가정을 쓰면 $y' = [c']$이고 $c''$에서 $c'$으로 $2^{i-1}$ 이하의 걸음에 간다. 두 열을 이으면 $2^i$ 이하이다. 거꾸로 $c$에서 $c'$으로 $h \le 2^i$걸음에 가면, $h$와 $2^{i-1}$ 가운데 작은 것을 $h_1$이라 할 때 $h - h_1 \le 2^{i-1}$이므로 $h_1$걸음 뒤의 배치 $c''$에 대하여 $g = [c'']$이 두 조건을 만족한다.

*깊이.* SC (4)의 (ii)의 $C_0$에 대하여 $|\mathcal{K}_S(x)| \le 2^{C_0(S + \ell(n)) + C_0}$이다. $\ell(n) \le s(n)$이므로 $C_1 = C_0(2C + 1) + C_0$으로 두면 지수는 $C_1 s(n) + C_1$ 이하이다. $r(n) = C_1 s(n) + C_1$로 둔다. $c_x = I_N(x)$라 하자. $S \ge 1$이므로 $c_x \in \mathcal{K}_S(x)$이다. 다음 둘이 같다.
- $x \in L$이다.
- 길이가 $T$이고 $\hat{q}_+ \ddagger$로 시작하며 $\Phi_{r(n)}([c_x], y) = 1$인 $y \in \Sigma^*$가 있다.

$x \in L$이면 SC (4)의 (iv)에 의해 길이가 $|\mathcal{K}_S(x)| \le 2^{r(n)}$보다 작은 선택 단어로 상태가 $q_+$인 배치 $c'$에 이르고, SC (4)의 (i)에 의해 도중의 배치는 모두 $\mathcal{K}_S(x)$의 원소이다. (다)에 의해 $y = [c']$이면 된다. 거꾸로 그런 $y$가 있으면 (다)에 의해 $y = [c']$이고, $c'$은 상태가 $q_+$이며 어떤 선택 단어로 $c_x$에서 이른다. 따라서 $N$이 $x$를 수용한다.

*공간.* $1^{s(|x|)}$과 $1^{\ell(|x|)}$은 $s$-공간 걸음으로 얻어지고(가정, IT (7)의 (iv)와 $\ell \le s$), IT (2)의 (i)로 이어 붙여 $1^{r(|x|)}$, $1^{S}$, $1^{T}$, $0^\rho$도 $s$-공간 걸음으로 얻는다. $[c_x]$의 토막은 $\hat{q}_0$, $0^\rho$이고, $2 \le i \le k$마다 $u_i$는 ${\blacktriangleright}$에 대응하는 한 글자, $v_i$는 $\square$에 대응하는 글자 $S - 1$개이므로 $[c_x]$도 $s$-공간 걸음으로 얻는다. $\kappa$, $\operatorname{ch}$, $\operatorname{nx}_0$, $\operatorname{nx}_1$은 IT (2), (7)의 (ii), (4)의 (i)과 $\sigma_a$에 의해 $s$-공간 걸음이다. $a_0^T$는 $a_0^{|g|}$으로, $g = a_{b-1}^T$인지는 $g \in \{a_{b-1}\}^*$인지로 안다. $Z$ 위에서 $|z| \le r(n) + 3T + 2$는 어떤 수 $K$에 대하여 $K s(n) + K$ 이하이고, $\delta(x, z) \le r(n)$이다.
$$
\begin{aligned}
&(r(n) + 1)(s(n) + 1) \\
&\le (C_1 + 1)(s(n) + 1)^2
\end{aligned}
$$
이므로 오른쪽을 $s_1(n)$으로 두면 IT (6)의 (iii)에 의해 $\Phi$는 $Z$ 위에서 공간 $s_1(|x|)$로 얻어진다. $s(n) \le s_1(n)$이므로 IT (1)의 (i), (v), (vi)에 의해, 길이가 $T$인 $y \in \Sigma^*$에 대한 관계 "$y$는 $\hat{q}_+ \ddagger$로 시작하고 $\Phi(x, (1^{r(n)}, [c_x], y, a_0^T, 00)) = 1$이다"도 공간 $s_1(|x|)$로 판정된다. $u = 1^T$로 IT (7)의 (iii)을 쓰면 그런 $y$가 있는지가 공간 $s_1(|x|)$로 판정된다. IT (3)의 (ii)에 의해 $L \in \operatorname{DSPACE}(s_1)$이다. $(s(n) + 1)^2 \le 2 s(n)^2 + 2$이므로 $s_1(n) \le 2(C_1 + 1) s(n)^2 + 2(C_1 + 1)$이고, SC (3)의 (i)에 의해 $L \in \operatorname{DSPACE}(s^2)$이다.

**(3)** (1)의 (ii)와 (2)에서 $s(n) = n^d$으로 두면 $(n^d)^2 = n^{2d}$이다. 따라서 $\mathsf{NPSPACE} \subseteq \mathsf{PSPACE}$이고, 거꾸로는 SC (6)이다. 마지막 말은 SC (3)의 (iv)에 의해 $A^* - L \in \mathsf{PSPACE}$인 것에서 나온다.

**(4)** (1)의 (ii)와 (2)에서 $s = \ell$로 두면 $\mathsf{NL} \subseteq \operatorname{DSPACE}(\ell^2)$이다. SC (1)의 (iii)에 의해 $\ell(n)^2 \le 4n + 2$이므로 SC (3)의 (i)에 의해 $\operatorname{DSPACE}(\ell^2) \subseteq \operatorname{DSPACE}(n)$이다. $\mathrm{REACH} \in \mathsf{NL}$은 [[reachability-is-nl-complete|도달 문제의 NL 완전성]]의 (2)이다.
:::

## 예시와 반례

:::example[네 걸음을 둘로 나누기]
배치 다섯 개가 $c_0, c_1, c_2, c_3, c_4$의 차례로 한 걸음씩 이어져 있다고 합시다. $\Phi_2([c_0], [c_4])$를 물으면 가운데 후보로 $[c_2]$가 나올 때 $\Phi_1([c_0], [c_2])$와 $\Phi_1([c_2], [c_4])$가 모두 $1$입니다. $\Phi_1([c_0], [c_2])$는 다시 $[c_1]$에서 두 번의 한 걸음 물음이 됩니다. 세 걸음 만에 가는 $\Phi_2([c_0], [c_3])$도 $1$입니다. "정확히 네 걸음"이 아니라 "네 걸음 이하"를 묻고, $\Phi_0$이 제자리에 머무는 것도 허락하기 때문입니다.
:::

:::example[더미의 높이]
$s(n) = n$이고 $C_1 = 10$이면 $n = 100$일 때 깊이는 $r(100) = 1010$입니다. 줄 하나의 길이는 $K \cdot 100 + K$ 이하이므로 더미 전체는 $1011 \cdot (100 K + K)$쯤입니다. 한편 가운데 후보는 길이가 $T$인 모든 단어이므로 $b^T$개입니다. 걸음 수는 매우 크지만 한꺼번에 적혀 있는 칸은 $n^2$의 상수배입니다.
:::

:::counterexample[길을 처음부터 따라가며 적으면 공간이 모자란다]
비결정적 기계의 선택을 모두 시험하려고 선택 단어를 적어 두면, 그 길이가 $2^{C_1 s(n) + C_1}$에 가까울 수 있습니다. 길이가 $n$인 입력에서 이만큼의 칸을 쓰면 $s(n) = n$일 때 다항 공간이 아닙니다. 새비치의 방법은 길을 적지 않고, 나누는 자리의 배치만 깊이마다 하나씩 적습니다.
:::

:::counterexample[로그 공간에서는 같다는 결론이 나오지 않는다]
(2)를 $s = \ell$로 쓰면 $\operatorname{DSPACE}(\ell^2)$에 속한다는 것만 나옵니다. $\ell(n)^2$은 $\ell(n)$의 상수배 이하가 아닙니다. $\ell(n)^2 \le D \ell(n) + D$가 모든 $n$에서 성립한다면 $n = 2^{D + 1}$에서 $\ell(n) = D + 2$이므로 $(D + 2)^2 \le D(D + 2) + D$여야 하는데, 왼쪽은 $D^2 + 4D + 4$, 오른쪽은 $D^2 + 3D$입니다. 다항 공간에서는 $n^d$의 제곱이 $n^{2d}$이고 지수 $d$를 바꾸어도 되므로 같다는 결론이 나옵니다.
:::

## 확인 질문

:::check[가운데 후보로 배치가 아닌 단어를 넣어도 왜 틀린 답이 나오지 않을까요?]
앞 절반의 물음 $\Phi_{i-1}([c], g)$를 먼저 보기 때문입니다. (다)에 의해 배치 $c$에서 출발하면 이 값은 $g$가 진짜 배치의 부호일 때만 $1$입니다. 배치가 아닌 $g$는 여기에서 떨어지므로, 뒤 절반의 물음에서 $g$가 출발점이 되는 일은 진짜 배치일 때만 일어납니다.
:::

:::check[두 절반의 물음에 드는 칸을 왜 더하지 않을까요?]
앞 절반의 물음을 다 풀고 나면 답 한 글자만 남기고 거기에 쓴 칸을 비웁니다. 뒤 절반의 물음은 같은 칸을 다시 씁니다. 그래서 깊이가 하나 늘 때마다 줄 하나만큼만 더 듭니다. 두 물음의 칸을 더한다면 깊이가 하나 늘 때마다 두 배가 되어 $2^{r(n)}$배만큼 들 것입니다.
:::
