---
title: 도달 문제의 NL 완전성
title_en: Reachability Is NL-Complete
aliases: [NL 완전, NL 어려움, 도달 문제, 배치 그래프, NL-complete, NL-hard, st-connectivity, STCON, PATH, graph accessibility problem, GAP]
kind: theorem
field: computer-science
msc: ["68Q15", "68Q17"]
level: undergrad
summary: 유향그래프에서 한 꼭짓점에서 다른 꼭짓점에 도달할 수 있는지 묻는 언어는 비결정적 로그 공간으로 알아볼 수 있고, NL 의 모든 언어가 이 언어로 로그 공간에서 환원된다. 따라서 NL 의 언어는 모두 다항 시간에 결정되고, 이 언어 하나가 L 에 속하는지가 L 과 NL 이 같은지를 정한다.
requires: [codes-of-graphs-and-reachability, log-space-reduction, multihead-programs, space-complexity-classes, polynomial-time-reduction, polynomial-time-function, np-complete-language, time-and-space-of-a-turing-machine, turing-machine, prime-power-divisors]
proof: full
sources:
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:271–293 (GAP 과 그것이 NL 에 속한다는 것), 1053–1080 (GAP 의 NL 완전성)"
    checked: original
    note: "출처는 기계의 배치를 꼭짓점으로 하고 수용하는 배치가 하나라고 가정한다. 이 항목은 머리 프로그램의 배치에 번호를 붙이고, 수용하는 배치마다 새 꼭짓점 하나로 가는 화살표를 둔다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:30539–30565 (PATH 와 그것이 NL 에 속한다는 것), 30857–30905 (NL 완전의 정의, PATH 의 NL 완전성, NL ⊆ P), 30712–30715, 30726–30730, 31238–31242, 31293–31295 (연습문제)"
    checked: original
    note: "NL ⊆ P 를 도달 문제가 다항 시간에 풀린다는 것과 환원에서 얻는 길이 같다. 출처는 수용하는 배치를 하나로 만들어 두고 환원하며, 걷기에 걸음 수의 계수기를 두어 모든 갈래가 멈추게 한다. 확인 질문 '걷는 동안 지나온 꼭짓점을 모두 적어 두면 어떻게 될까요?'는 지나온 꼭짓점의 목록을 적는 알고리즘의 틀린 곳을 찾는 출처의 연습문제와, 확인 질문 '걷기에서 고르는 일이 영원히 이어질 수도 있을까요?'는 고리가 있는 배치의 그래프에서 끝나지 않는 갈래를 묻는 출처의 연습문제와 같은 발상이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Problems/STCON/Completeness.lean:69 (mem_NL), 75 (logSpaceReducible_of_mem_NL), 90 (logSpaceComplete), 108 (mem_L_iff_forall_NL_eq_L); Complexity/Computability/Complexity/Classes/LogSpace/PolyTime.lean:57 (NL_subset_P)"
    checked: original
    note: "형식적 증명. 수용하는 꼭짓점 뒤에 새 꼭짓점 하나를 두는 것이 이 항목과 같다. 그래프의 부호는 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
유향그래프, 화살표, 걸음, 도달할 수 있다는 것, 부호 $\langle D \rangle$, 언어 $\mathrm{REACH}$는 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 것이고, 비결정적 머리 프로그램, 배치, 묶음, $\operatorname{dig}$은 [[multihead-programs|머리 프로그램]]의 것이다. $\le_{\mathrm{L}}$은 [[log-space-reduction|로그 공간 환원]], $\mathsf{L}$과 $\mathsf{NL}$은 [[space-complexity-classes|공간 복잡도 모임]], $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 글자 $\#$은 [[turing-machine|튜링 기계]]의 것이다. $\mathrm{REACH}$는 $\{0, 1, \#\}$ 위의 언어로 본다.

**NL 어려움과 NL 완전.** $B$가 입력 알파벳이고 $K \subseteq B^*$라 하자. $\mathsf{NL}$에 속하는 모든 언어 $L$과 $L \subseteq A^*$인 모든 입력 알파벳 $A$에 대하여 $A$ 위의 언어 $L$이 $B$ 위의 언어 $K$로 로그 공간에서 환원되면, $B$ 위의 언어 $K$가 **NL 어려움**(NL-hard)이라 한다. $K$가 NL 어려움이고 $K \in \mathsf{NL}$이면 **NL 완전**(NL-complete)이라 한다. [[np-complete-language|NP 완전 언어]]의 정의와 달리 다항 시간 환원이 아니라 로그 공간 환원을 쓴다.

**배치의 번호.** $\mathcal{P} = (k, Q, q_0, H, \delta_0, \delta_1)$이 $A$ 위의 비결정적 머리 프로그램이고 $g \ge 2$, $Q = \{0, 1, \dots, g - 1\}$, $q_0 = 0$이라 하자. $x \in A^*$에서 $N = |x| + 2$로 두고, 배치 $(q, v)$의 번호를 $q N^k + \operatorname{dig}_N(v_1, \dots, v_k)$로 정한다. $K_{\mathcal{P}}(x) = g N^k$으로 둔다. $0 \le i, j < K_{\mathcal{P}}(x)$일 때, 번호가 $j$인 배치가 번호가 $i$인 배치의 $\delta_0$이나 $\delta_1$에 의한 다음 배치이면 $i \rightsquigarrow_x j$로 쓴다.

다음이 성립한다.

1. (배치의 번호) $\mathcal{P}$가 위와 같다고 하자.
   - (i) 번호는 $x$에서 $\mathcal{P}$의 배치 전체에서 $\{0, 1, \dots, K_{\mathcal{P}}(x) - 1\}$로 가는 전단사이다. 모든 변수가 $0$인 처음 배치의 번호는 $0$이다. $h \in H$일 때 처음 배치에서 $h$로 끝나는 선택 단어가 있는 것은 정확히, $i_0 = 0$이고 $1 \le t \le T$이면 $i_{t-1} \rightsquigarrow_x i_t$이며 $i_T$가 상태 $h$인 배치의 번호인 열 $i_0, \dots, i_T$($T \ge 0$)가 있을 때이다.
   - (ii) $R \ge g + k$라 하고 $U$, $V$를 변수를 함께 쓰지 않는 길이 $R$인 묶음이라 하자. $K_{\mathcal{P}}(x) < (|x| + 2)^R$이다. 다음을 하는, 늘 끝나는 결정적인 머리 프로그램이 있다. $\overline{V}$를 $K_{\mathcal{P}}(x)$로 바꾸는 것. $\overline{U} < K_{\mathcal{P}}(x)$일 때 번호가 $\overline{U}$인 배치의 상태에 따라 다른 출구로 끝나는 것. $\overline{U}, \overline{V} < K_{\mathcal{P}}(x)$일 때 $\overline{U} \rightsquigarrow_x \overline{V}$인지에 따라 다른 출구로 끝나는 것. 뒤의 둘은 $U$와 $V$를 바꾸지 않는다.
2. $\mathrm{REACH} \in \mathsf{NL}$이다.
3. $L \in \mathsf{NL}$이고 $L \subseteq A^*$이면 $L \le_{\mathrm{L}} \mathrm{REACH}$이다.
4. $\mathrm{REACH}$는 NL 완전이다.
5. $\mathsf{NL} \subseteq \mathsf{P}$이다. 따라서 $\mathsf{L} \subseteq \mathsf{NL} \subseteq \mathsf{P}$이다.
6. (완전한 언어의 성질) $K \subseteq B^*$, $J \subseteq E^*$이고 $B$, $E$가 입력 알파벳이라 하자.
   - (i) $K$가 NL 완전이면, $K \in \mathsf{L}$인 것은 정확히 $\mathsf{L} = \mathsf{NL}$일 때이다. 특히 $\mathrm{REACH} \in \mathsf{L}$인 것은 정확히 $\mathsf{L} = \mathsf{NL}$일 때이다.
   - (ii) $K$가 NL 어려움이고 $K \le_{\mathrm{L}} J$이면 $J$도 NL 어려움이다. 여기에 $J \in \mathsf{NL}$이면 $J$는 NL 완전이다.

$\mathsf{NL} = \mathsf{P}$인지는 알려지지 않았다.
:::

:::english
Directed graphs, arcs, walks, reachability, the code $\langle D \rangle$ and the language $\mathrm{REACH}$ are as in "codes of graphs and reachability", and nondeterministic multihead programs, configurations, blocks and $\operatorname{dig}$ as in "multihead programs". $\le_{\mathrm{L}}$ is as in "log-space reduction", $\mathsf{L}$ and $\mathsf{NL}$ as in "space complexity classes", $\mathsf{P}$ as in "polynomial-time functions", numbers and input alphabets as in "time and space of a Turing machine", and the letter $\#$ as in "Turing machine". $\mathrm{REACH}$ is regarded as a language over $\{0, 1, \#\}$.

**NL-hard and NL-complete.** Let $B$ be an input alphabet and $K \subseteq B^*$. If for every language $L$ in $\mathsf{NL}$ and every input alphabet $A$ with $L \subseteq A^*$ the language $L$ over $A$ log-space reduces to the language $K$ over $B$, the language $K$ over $B$ is called **NL-hard**. If $K$ is NL-hard and $K \in \mathsf{NL}$, it is called **NL-complete**. Unlike in the definition of "NP-complete languages", log-space reductions are used instead of polynomial-time reductions.

**Numbers of configurations.** Let $\mathcal{P} = (k, Q, q_0, H, \delta_0, \delta_1)$ be a nondeterministic multihead program over $A$, $g \ge 2$, $Q = \{0, 1, \dots, g - 1\}$ and $q_0 = 0$. For $x \in A^*$ put $N = |x| + 2$, and let the number of the configuration $(q, v)$ be $q N^k + \operatorname{dig}_N(v_1, \dots, v_k)$. Put $K_{\mathcal{P}}(x) = g N^k$. For $0 \le i, j < K_{\mathcal{P}}(x)$ we write $i \rightsquigarrow_x j$ if the configuration with number $j$ is the next configuration, by $\delta_0$ or $\delta_1$, of the configuration with number $i$.

The following hold.

1. (Numbers of configurations) Let $\mathcal{P}$ be as above.
   - (i) Numbering is a bijection from the set of all configurations of $\mathcal{P}$ on $x$ to $\{0, 1, \dots, K_{\mathcal{P}}(x) - 1\}$. The initial configuration, with all variables $0$, has the number $0$. For $h \in H$, there is a choice word leading from the initial configuration to $h$ if and only if there is a sequence $i_0, \dots, i_T$ ($T \ge 0$) with $i_0 = 0$, $i_{t-1} \rightsquigarrow_x i_t$ for $1 \le t \le T$, and $i_T$ the number of a configuration with state $h$.
   - (ii) Let $R \ge g + k$ and let $U$, $V$ be blocks of length $R$ sharing no variable. Then $K_{\mathcal{P}}(x) < (|x| + 2)^R$. There are deterministic multihead programs, always ending, that do the following. Changing $\overline{V}$ to $K_{\mathcal{P}}(x)$. When $\overline{U} < K_{\mathcal{P}}(x)$, ending at different exits according to the state of the configuration with number $\overline{U}$. When $\overline{U}, \overline{V} < K_{\mathcal{P}}(x)$, ending at different exits according to whether $\overline{U} \rightsquigarrow_x \overline{V}$. The last two do not change $U$ and $V$.
2. $\mathrm{REACH} \in \mathsf{NL}$.
3. If $L \in \mathsf{NL}$ and $L \subseteq A^*$, then $L \le_{\mathrm{L}} \mathrm{REACH}$.
4. $\mathrm{REACH}$ is NL-complete.
5. $\mathsf{NL} \subseteq \mathsf{P}$. Hence $\mathsf{L} \subseteq \mathsf{NL} \subseteq \mathsf{P}$.
6. (Properties of complete languages) Let $K \subseteq B^*$, $J \subseteq E^*$, where $B$, $E$ are input alphabets.
   - (i) If $K$ is NL-complete, then $K \in \mathsf{L}$ if and only if $\mathsf{L} = \mathsf{NL}$. In particular $\mathrm{REACH} \in \mathsf{L}$ if and only if $\mathsf{L} = \mathsf{NL}$.
   - (ii) If $K$ is NL-hard and $K \le_{\mathrm{L}} J$, then $J$ is NL-hard. If moreover $J \in \mathsf{NL}$, then $J$ is NL-complete.

It is not known whether $\mathsf{NL} = \mathsf{P}$.
:::

## 직관

낯선 도시에서 지도 없이 길을 찾는다고 합시다. 지나온 길은 기억하지 못하고, 지금 서 있는 교차로의 번호만 손바닥에 적어 둡니다. 갈림길마다 운에 맡겨 하나를 고릅니다. 목적지에 갈 수 있는 길이 있기만 하면, 운이 아주 좋을 때 도착합니다. 도달 문제가 $\mathsf{NL}$에 속하는 까닭이 이것입니다. 적어 둘 것은 꼭짓점 번호 몇 개뿐입니다.

거꾸로 방향이 더 놀랍습니다. 비결정적 로그 공간으로 할 수 있는 일은 모두 길 찾기입니다. 프로그램이 놓일 수 있는 모습, 곧 배치 하나하나를 교차로로 삼고, 한 걸음에 갈 수 있는 배치로 화살표를 그립니다. 그러면 "이 입력을 수용하는 선택이 있는가"는 "처음 배치에서 수용하는 배치로 가는 길이 있는가"와 같은 물음입니다. 수용하는 배치가 여럿일 수 있으므로, 어느 수용 배치에서나 갈 수 있는 꼭짓점을 하나 더 두어 목적지로 삼습니다.

이 지도는 너무 커서 적어 둘 수 없습니다. 그러나 지도의 글자 하나하나는 바로 계산할 수 있습니다. "$i$번 배치에서 $j$번 배치로 한 걸음에 가는가"만 답하면 되는데, 배치의 번호를 풀어 상태와 손가락의 자리를 알아내고 규칙표를 한 번 보면 됩니다. 로그 공간 환원이 글자마다 답하는 꼴로 정의되어 있어서 이것으로 충분합니다.

지도의 크기는 $n$의 다항식 이하입니다. 다항 시간이 있으면 지도를 다 그려 놓고 길을 찾을 수 있습니다. 그래서 $\mathsf{NL} \subseteq \mathsf{P}$입니다.

완전성을 말할 때 다항 시간 환원을 쓰면 아무것도 말하지 않는 셈이 됩니다. $\mathsf{NL}$의 문제는 다항 시간에 이미 다 풀 수 있기 때문입니다. 아래의 반례에서 확인합니다.

## 증명

:::idea
배치에 번호를 붙이고, 번호를 묶음의 값으로 다룬다. 도달 문제는 지금 꼭짓점과 다음 꼭짓점만 들고 걷는다. 환원은 배치의 그래프의 부호를 자리마다 계산한다.
:::

:::hint
$1^m \# a \#$에서 $a$의 $(u - 1)m + v$번째 글자가 $u$에서 $v$로 가는 화살표가 있는지를 말한다.
:::

:::hint
상태의 이름을 $0, 1, \dots, g - 1$로 바꾸면 배치를 $(n + 2)$진법의 수로 적을 수 있다. 상태는 몫, 변수의 값은 나머지에 있다.
:::

:::proof
[[multihead-programs|머리 프로그램]]의 번호는 "MP", [[log-space-reduction|로그 공간 환원]]의 번호는 "LR", [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 번호는 "GR"을 붙여 인용한다. 부품은 MP (2)로 잇고, 묶음의 셈은 MP (3)으로 한다. 묶음의 값이 $n + 1$ 이하이면 마지막 변수의 값이 묶음의 값이고 나머지 변수는 $0$이므로, 그 마지막 변수로 입력의 글자를 읽을 수 있다.

**(1)** (i) MP (3)에 의해 $\operatorname{dig}_N$은 자리 $k$개의 열 전체에서 $\{0, \dots, N^k - 1\}$로 가는 전단사이고, $0 \le q < g$이므로 나눗셈의 몫과 나머지의 유일성에 의해 번호는 전단사이다. 처음 배치의 번호는 $0 \cdot N^k + 0 = 0$이다. 선택 단어를 따라간 배치의 번호를 차례로 적으면 이런 열이 된다. 거꾸로 이런 열이 있으면 걸음마다 $\delta_0$과 $\delta_1$ 가운데 다음 번호를 주는 것을 고른다(둘 다 되면 $\delta_0$). $i_T$에 이르기 전에 상태가 $H$의 원소가 되었으면 그 뒤로 배치가 바뀌지 않으므로 그 상태가 $h$이다.

(ii) $g < 2^g \le N^g$이므로 $g N^k < N^{g + k} \le N^R$이다([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 지수법칙). $R \ge k + 1$이므로, 뒤에서 $k + 1$번째 변수의 값이 $1$이고 나머지가 $0$인 묶음의 값이 $N^k$이다. $g < 2^R$이므로 $g$를 묶음의 값으로 두고 곱하면 $K_{\mathcal{P}}(x)$를 얻는다. $\overline{U}$를 $N^k$으로 나눈 몫 $q$는 $0, \dots, g - 1$과 차례로 견주어 안다. 나머지 $\operatorname{dig}_N(v)$는 $N^k$보다 작으므로 그것을 담은 묶음의 앞의 $R - k$개의 변수는 $0$이고 마지막 $k$개의 변수의 값이 차례로 $v_1, \dots, v_k$이다. $\overline{V}$도 같은 방법으로 상태 $q'$과 자리 $v'_1, \dots, v'_k$로 푼다. $a = 0, 1$에 대하여, $v$를 담은 변수를 새 변수에 복사하고, 그 글자들과 같음의 관계를 보고 $q$에서 $\delta_a$가 주는 명령을 한 뒤, 새 상태가 $q'$이고 새 값이 $v'$과 같은지 본다. $q \in H$이면 배치를 그대로 두고 견준다. $a = 0$이나 $a = 1$에서 같으면 $\overline{U} \rightsquigarrow_x \overline{V}$이다.

**(2)** $\mathrm{REACH}$를 수용하는 $\{0, 1, \#\}$ 위의 비결정적 머리 프로그램을 만든다. 입력 $y$의 길이를 $n$이라 하고 길이 $3$인 묶음을 쓴다.

*꼴 보기.* 변수로 $y$를 훑어 $\#$이 정확히 네 번 나오고 마지막 글자가 $\#$인지 본다. 차례로 그 자리를 $h_1 < h_2 < h_3 < h_4 = n$이라 하고 변수 넷에 둔다. 자리 $1$부터 $h_1 - 1$까지, $h_2 + 1$부터 $h_3 - 1$까지, $h_3 + 1$부터 $h_4 - 1$까지의 글자가 모두 $1$이고, $h_1 + 1$부터 $h_2 - 1$까지의 글자가 $0$이나 $1$인지 본다. 이때 $y = 1^m \# a \# 1^s \# 1^t \#$이고 $m = h_1 - 1$, $s = h_3 - h_2 - 1$, $t = h_4 - h_3 - 1$이다. 이 수들은 변수를 옮기며 세어 묶음에 둔다. $m \ge 1$, $1 \le s \le m$, $1 \le t \le m$인지와 $h_1 + m^2 + 1 = h_2$인지 본다. $m \le n$이므로 $m^2 + n + 1 < (n + 2)^2$이고 넘치지 않는다. 하나라도 어긋나면 거부한다. 모두 맞는 것은 정확히 $y = \langle D \rangle 1^s \# 1^t \#$인 유향그래프 $D = (\{1, \dots, m\}, E)$와 $1 \le s, t \le m$이 있을 때이다. 여기까지는 결정적이고 늘 끝난다.

*걷기.* 묶음 $U$의 값을 $s$로 하고 다음을 되풀이한다. $\overline{U} = t$이면 수용한다. 아니면 묶음 $V$를 $1$로 하고, "$1$ 늘린다"와 "그만둔다" 가운데 하나를 고르는 일을 그만둘 때까지 되풀이한다. 늘린 값이 $m$보다 커지면 거부한다. 그만두면 $u = \overline{U}$, $v = \overline{V}$에 대하여 자리
$$
h_1 + (u - 1)m + v
$$
의 글자를 본다. 이 자리는 $h_1 + m^2$ 이하이므로 $y$의 자리이고, 그 글자는 $a_{uv}$이다. $1$이면 $\overline{U}$를 $v$로 하고 되풀이의 처음으로 간다. $0$이면 거부한다.

되풀이의 처음에 있을 때마다 $\overline{U}$는 $s$에서 도달할 수 있는 꼭짓점이다. 처음에는 $s$이고, 바뀔 때는 화살표를 따라가기 때문이다. 따라서 수용하는 선택이 있으면 $y \in \mathrm{REACH}$이다. 거꾸로 $s$에서 $t$로 가는 걸음 $w(0), \dots, w(l)$이 있으면 가장 짧은 것을 잡는다. $i < l$이면 $w(i) \ne t$이다. 차례로 $v = w(1), \dots, w(l)$에서 그만두는 선택을 따라가면 $\overline{U} = t$에 이르러 수용한다. $s = t$이면 $l = 0$이고 바로 수용한다. MP (5)에 의해 $\mathrm{REACH} \in \mathsf{NL}$이다.

**(3)** MP (5)에 의해 $A$ 위의 언어 $L$을 수용하는 비결정적 머리 프로그램 $\mathcal{P}$가 있다. 상태의 이름을 바꾸어 $Q = \{0, \dots, g - 1\}$, $q_0 = 0$으로 둔다. $q_+ \ne q_-$이므로 $g \ge 2$이다. $x \in A^*$에서 $m = K_{\mathcal{P}}(x) + 1$로 두고, 꼭짓점이 $1, \dots, m$인 유향그래프 $D_x$를 다음 화살표로 정한다.
- $1 \le i, j < m$이고 $i - 1 \rightsquigarrow_x j - 1$이면 $(i, j)$.
- $1 \le i < m$이고 번호가 $i - 1$인 배치의 상태가 $q_+$이면 $(i, m)$.

$f(x) = \langle D_x \rangle 1 \# 1^m \#$으로 둔다. $x \in L$인 것은 $D_x$에서 $1$에서 $m$에 도달할 수 있는 것과 같다. $x \in L$이면 (1)의 (i)의 열 $i_0, \dots, i_T$가 $h = q_+$로 있고 $i_0 + 1, \dots, i_T + 1, m$이 걸음이다. 거꾸로 $1$에서 $m$으로 가는 걸음이 있으면, $m$에서 나가는 화살표가 없고 $1 \ne m$이므로 그 걸음은 마지막에만 $m$이고, 마지막 화살표의 앞 꼭짓점은 상태가 $q_+$인 배치이다. 마지막 꼭짓점을 뺀 것에서 $1$씩 빼면 (1)의 (i)의 열이다. 따라서 $x \in L$인 것은 정확히 $f(x) \in \mathrm{REACH}$일 때이다.

$f$가 로그 공간 함수임을 보인다. GR (2)의 (i)에 의해 $|f(x)| = m^2 + 2m + 5$이다. $m = g(n + 2)^k + 1$이므로 이것은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 (2)의 (i), (ii)에 의해 다항식으로 유계이고, $|f(x)| \le Cn^d + C$인 $C$, $d$가 있다. $r = 2C + d + 1$로 두면 LR (1)의 (i)에 의해 $|f(x)| + 1 < N^r$이다. 길이 $R = r + g + k$인 묶음으로 셈한다. 아래에 나오는 수는 모두 $|f(x)|$ 이하이거나 $g N^k$ 이하이므로 넘치지 않는다. (1)의 (ii)로 $m$을 얻고, 주어진 자리 $p$를 다음과 견준다.

| 자리 $p$ | 글자 |
|---|---|
| $0$ | ${\blacktriangleright}$ |
| $1 \le p \le m$ | $1$ |
| $m + 1$ | $\#$ |
| $m + 2 \le p \le m + 1 + m^2$ | $a_{ij}$ |
| $m^2 + m + 2$ | $\#$ |
| $m^2 + m + 3$ | $1$ |
| $m^2 + m + 4$ | $\#$ |
| $m^2 + m + 5 \le p \le m^2 + 2m + 4$ | $1$ |
| $m^2 + 2m + 5$ | $\#$ |
| 그 밖 | $\square$ |

넷째 줄에서는 $p - (m + 2) = (i - 1)m + (j - 1)$, $0 \le j - 1 < m$이므로 $m$으로 나눈 몫과 나머지로 $i - 1$과 $j - 1$을 얻는다. $i = m$이면 $a_{ij} = 0$이다. $i < m$, $j = m$이면 (1)의 (ii)로 번호가 $i - 1$인 배치의 상태가 $q_+$인지 보고, $i, j < m$이면 $i - 1 \rightsquigarrow_x j - 1$인지 본다. 이 프로그램은 결정적이고 늘 끝나므로 $f$의 글자 프로그램이다.

**(4)** (2)와 (3)이다.

**(5)** $L \in \mathsf{NL}$, $L \subseteq A^*$이면 (3)과 LR (6)의 (ii)에 의해 $L \le_{\mathrm{p}} \mathrm{REACH}$이다. GR (3)에 의해 $\mathrm{REACH} \in \mathsf{P}$이고, [[polynomial-time-reduction|다항 시간 환원]]의 (4)에 의해 $L \in \mathsf{P}$이다. $\mathsf{L} \subseteq \mathsf{NL}$은 공간 복잡도 모임의 (6)이다.

**(6)** (i) $K \in \mathsf{L}$이고 $L \in \mathsf{NL}$, $L \subseteq A^*$이면 $L \le_{\mathrm{L}} K$이고 LR (6)의 (iii)에 의해 $L \in \mathsf{L}$이다. $\mathsf{L} \subseteq \mathsf{NL}$이므로 두 모임이 같다. 거꾸로 $\mathsf{L} = \mathsf{NL}$이면 $K \in \mathsf{NL} = \mathsf{L}$이다. 뒤의 말은 (4)에서 나온다. (ii) $L \in \mathsf{NL}$, $L \subseteq A^*$이면 $L \le_{\mathrm{L}} K \le_{\mathrm{L}} J$이고 LR (6)의 (i)을 쓴다.
:::

## 예시와 반례

:::example[빈 입력에서의 그래프]
변수가 하나이고 상태가 $0, 1, 2$이며 $q_+ = 1$, $q_- = 2$인 프로그램을 봅시다. 상태 $0$에서 ${\blacktriangleright}$를 읽으면 "$+1$" 하고 상태 $0$에 머물고, $\square$를 읽으면 $1$로 간다고 합시다. $x = \varepsilon$이면 $N = 2$, $K_{\mathcal{P}}(x) = 3 \cdot 2 = 6$이고 $m = 7$입니다. 처음 배치 $(0, 0)$의 번호는 $0$, 다음 배치 $(0, 1)$의 번호는 $1$, 그다음 $(1, 1)$의 번호는 $1 \cdot 2 + 1 = 3$입니다. 그래프에서는 $1, 2, 4, 7$로 걷습니다. 상태 $1$인 배치의 번호는 $2$와 $3$이므로 꼭짓점 $3$과 $4$에서 꼭짓점 $7$로 화살표가 갑니다.
:::

:::example[나갈 수 없는 꼭짓점이 있는지 묻기]
$\{0, 1, \#\}$ 위의 언어로, 꼭짓점 $s$에서 화살표가 하나도 나가지 않는 $\langle D \rangle 1^s \#$ 전체는 $\mathsf{L}$에 속합니다. $a$에서 $s$번째 줄의 글자 $m$개를 차례로 보면 되고 고를 일이 없습니다. 도달 문제에서 고르기가 필요한 것은 걸음이 여러 번 이어지고, 갈림길마다 어디로 가야 하는지 모르기 때문입니다.
:::

:::counterexample[다항 시간 환원으로는 NL 완전이 뜻을 잃는다]
정의에서 $\le_{\mathrm{L}}$을 $\le_{\mathrm{p}}$로 바꾸면, $\mathsf{NL}$에 속하고 $\emptyset$도 $B^*$도 아닌 모든 $K$가 완전하게 됩니다. (5)에 의해 $\mathsf{NL}$의 언어는 모두 $\mathsf{P}$에 속하고, [[polynomial-time-reduction|다항 시간 환원]]의 (5)의 (ii)에 의해 $\mathsf{P}$의 언어는 그런 $K$로 모두 환원되기 때문입니다. 이를테면 언어 $\{1\} \subseteq \{1\}^*$도 완전하게 됩니다. 로그 공간 환원으로는 $\{1\}$이 NL 완전인 것이 $\mathsf{L} = \mathsf{NL}$과 같은 말입니다. $\{1\} \in \mathsf{L}$이므로 (6)의 (i)에서 한쪽이 나오고, 다른 쪽은 로그 공간 환원의 (7)의 (iii)에서 나옵니다.
:::

:::counterexample[수용 배치가 하나라고 여기면 틀린다]
(3)에서 새 꼭짓점을 두지 않고 목적지를 "상태가 $q_+$이고 변수가 모두 $0$인 배치"로 잡으면 환원이 틀릴 수 있습니다. 첫 예의 프로그램은 $x = \varepsilon$을 수용하지만, 수용할 때의 배치는 변수가 $1$인 $(1, 1)$입니다. 변수가 $0$인 $(1, 0)$에는 도달하지 않습니다.
:::

## 확인 질문

:::check[걷는 동안 지나온 꼭짓점을 모두 적어 두면 어떻게 될까요?]
꼭짓점이 $m$개이면 지나온 꼭짓점의 목록은 번호 $m$개까지 될 수 있습니다. 변수의 수는 프로그램마다 정해져 있으므로 $m$이 커지면 다 적을 수 없습니다. 증명은 지금 꼭짓점만 적습니다. 같은 꼭짓점을 다시 지나도 답이 틀리지 않으므로 지나온 길을 기억할 필요가 없습니다.
:::

:::check[걷기에서 고르는 일이 영원히 이어질 수도 있을까요?]
다음 꼭짓점을 고르는 일은 값이 $m$을 넘으면 거부하므로 끝납니다. 그러나 걷기는 끝나지 않을 수 있습니다. 고리나 돌아오는 길이 있으면 같은 꼭짓점들을 계속 돌 수 있기 때문입니다. $\mathsf{NL}$의 정의는 끝나지 않는 선택을 허락하므로 문제가 되지 않습니다. 걸음 수를 세어 $m$번을 넘으면 거부하게 하면 모든 선택이 끝나게 할 수도 있습니다.
:::
