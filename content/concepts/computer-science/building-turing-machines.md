---
title: 튜링 기계 이어 붙이기
title_en: Building Turing Machines from Parts
aliases: [더미 배치, 실행한다, 흐름표, 이어 하기, 갈래, 되풀이, 훑기, 테이프 복사, stack configuration, flow chart, sequential composition, branching, loop, copying a tape]
kind: theorem
field: computer-science
msc: ["68Q04", "68Q15"]
level: undergrad
proof: full
summary: 한 기계의 멈춤 상태를 다른 기계의 처음 상태에 이으면 두 일을 차례로 하는 기계가 되고, 잇는 데에는 걸음이 더 들지 않는다. 이것으로 이어 하기, 갈래, 되풀이, 훑기를 만들고, 테이프를 비우고 옮기고 복사하고 견주는 부품의 걸음 수를 정확히 센다. 전이표를 적지 않고도 기계를 만들고 걸음 수를 셀 수 있게 된다.
requires: [turing-machine, time-and-space-of-a-turing-machine, formal-language, extension-order-on-partial-functions, reversal-and-homomorphisms-of-regular-languages, disjoint-union-count, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: afp-cook-levin
    loc: "Combinations.thy:48 (relocate), 110 (turing_machine_sequential), 317 (transforms_turing_machine_sequential), 422 (turing_machine_branch), 514 (transforms_branch_true), 580 (transforms_branch_false), 668 (turing_machine_loop), 887 (transforms_loop_for); Elementary.thy:55 (clean_tape), 506 (Copying and translating tape contents), 945 (tm_cp_until), 1481 (Moving to the start of the tape), 1628 (Erasing a tape), 1690 (Writing a symbol sequence), 1859 (Comparing two tapes); Basics.thy:2210 (Increasing the number of tapes)"
    checked: original
    note: "출처도 첫 기계의 멈춤 상태를 둘째 기계의 처음 상태로 삼아 잇는다. (3)은 transforms_turing_machine_sequential, (4)는 transforms_branch_true 와 transforms_branch_false, (5)는 turing_machine_loop 에 해당한다. 출처의 보조정리는 정해진 걸음 안에 멈추는 계산을 말하고, 이 항목은 멈추지 않는 경우도 진술에 넣는다. 출처의 갈래에서 조건이 참인 쪽과 되풀이의 몸통에는 끝에서 뛰는 걸음이 하나 더 있다. 머리를 단어의 마지막 글자에 두는 배치는 이 항목에서 정한 것이다. (8)의 단어 붙이기, 비우기, 복사, 같은지 보기와 (9)의 처음으로 가기에 해당하는 기계를 Elementary.thy 도 하나씩 만들고 걸음 수를 센다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Machines/Turing/MultiTape/Combinators/Comp.lean, Ite.lean, IterateWhile.lean, CopyWord.lean, Reverse.lean; Machine/ExtendTapes.lean:114 (Config.step_embed)"
    checked: original
    note: "파일마다 합성, 갈래, 되풀이, 복사, 뒤집기를 기계로 만든다. (7)은 ExtendTapes.lean 의 구성과 같은 일을 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
튜링 기계 $M = (k, \Gamma, Q, q_0, H, \delta)$, 자료 글자, 배치, $\operatorname{tape}$, $\operatorname{out}$, 처음 배치 $I_M$, 멈춘 시각은 [[turing-machine|튜링 기계]]의 것이고, 입력 알파벳, 시간 안에 계산한다는 것, 쓴 칸의 수는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. 단어는 [[formal-language|언어와 언어의 연산]], $\operatorname{rev}$는 [[reversal-and-homomorphisms-of-regular-languages|뒤집기와 준동형]], 부분함수와 $\operatorname{dom}$은 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 것이다. 아래에서 $k \ge 1$은 테이프의 개수이고, $i$, $j$는 테이프의 번호이다. $0$ 이상인 정수를 수라 한다.

**더미 배치.** $\mathbb{Z} - \{\square, {\blacktriangleright}\}$의 원소로 된 단어 $k$개의 열 $w = (w_1, \dots, w_k)$ 전체의 집합을 $\mathcal{W}_k$로 쓴다. $w \in \mathcal{W}_k$와 상태 $q$에 대하여, 테이프 $i$가 $\operatorname{tape}(w_i)$이고 그 머리의 자리가 $|w_i|$인 배치를 $[\![q, w]\!]$로 쓰고 **더미 배치**(stack configuration)라 한다. 테이프와 상태가 같고 머리의 자리가 모두 $0$인 배치를 $[\![q, w]\!]_0$으로 쓴다. 단어 $u$의 마지막 글자를 $\operatorname{top}(u)$로 쓰고, $\operatorname{top}(\varepsilon) = {\blacktriangleright}$로 정한다. $[\![q, w]\!]$에서 테이프 $i$의 머리가 읽는 글자는 $\operatorname{top}(w_i)$이다.

**실행한다.** 멈춤 상태가 하나뿐인 기계를 **프로그램**이라 하고, 그 멈춤 상태를 $h$로 쓴다. 처음 상태가 $h$여도 된다. $V \subseteq \mathcal{W}_k$이고 $F$가 $V$에서 $\mathcal{W}_k$로의 부분함수, $t$가 $\operatorname{dom} F$에서 수로 가는 함수라 하자. 테이프가 $k$개인 프로그램 $M$이 **$V$ 위에서 $F$를 걸음 수 $t$로 실행한다**(runs)는 것은, $V$의 원소에 나오는 글자가 모두 $M$의 자료 글자이고 모든 $w \in V$에서 다음 둘이 성립한다는 것이다.
- $w \in \operatorname{dom} F$이면 $M$은 $[\![q_0, w]\!]$에서 정확히 시각 $t(w)$에 $[\![h, F(w)]\!]$로 멈춘다.
- $w \notin \operatorname{dom} F$이면 $M$은 $[\![q_0, w]\!]$에서 멈추지 않는다.

$V$ 밖의 $w$에 대해서는 아무것도 말하지 않는다. 그런 $M$이 있으면 $F$가 $V$ 위에서 걸음 수 $t$로 **실행된다**고 한다. 이때 $V' \subseteq V$이면 $F$를 $V'$으로 제한한 것은 $V'$ 위에서 같은 걸음 수로 실행된다.

**흐름표.** $m \ge 1$이고 $M_j = (k, \Gamma_j, Q_j, q_j, H_j, \delta_j)$($1 \le j \le m$)가 테이프의 개수가 같은 기계라 하자. $E$는 $1, \dots, m$을 원소로 갖지 않는 정수의 유한집합이고, 그 원소를 **출구**라 한다. $1 \le j \le m$과 $h \in H_j$마다 $g(j, h) \in \{1, \dots, m\} \cup E$를 정한 것을 **흐름표**라 한다. $M_j$가 상태 $h$로 멈추면 $g(j, h)$로 가라는 뜻이다. 흐름표에 다음을 요구한다.
- (∗) $q_j \in H_j$이면 $g(j, q_j)$는 출구이거나 $q_{j'} \notin H_{j'}$인 $j'$이다.

다음이 성립한다.

1. (흐름표로 잇기) (∗)를 만족하는 흐름표와 $1 \le j_0 \le m$이 있고, $\Gamma$는 $\Gamma_1, \dots, \Gamma_m$을 모두 포함하는 알파벳이라 하자. 그러면 테이프가 $k$개이고 글자의 집합이 $\Gamma$, 멈춤 상태의 집합이 $E$인 기계 $M$과, $e \in E$이면 $\alpha(e) = e$이고 $\alpha(j_0)$이 $M$의 처음 상태인, $\{1, \dots, m\} \cup E$에서 $M$의 상태의 집합으로 가는 함수 $\alpha$가 있어 다음이 성립한다. $\tau$가 $\Gamma_j$의 글자를 적은 테이프 $k$개의 열이고 $p$가 머리의 자리의 열이라 하자.
   - (i) $M_j$가 $(q_j, \tau, p)$에서 시각 $t$에 $(h, \tau', p')$으로 멈추면, $M$은 $(\alpha(j), \tau, p)$에서 정확히 $t$걸음 뒤에 $(\alpha(g(j, h)), \tau', p')$에 이른다. $s < t$이면 $s$걸음 뒤의 상태는 $E$의 원소가 아니다. $s \le t$이면 $s$걸음 뒤의 테이프와 머리의 자리는 $M_j$의 계산에서와 같다.
   - (ii) $M_j$가 $(q_j, \tau, p)$에서 멈추지 않으면 $M$은 $(\alpha(j), \tau, p)$에서 멈추지 않는다.
2. (기본 동작) $V \subseteq \mathcal{W}_k$이고 $V$의 원소에 나오는 글자가 모두 어떤 입력 알파벳의 원소라 하자. 다음은 $V$ 위에서 실행된다.
   - (i) $\operatorname{Id}(w) = w$. 걸음 수는 $0$이다.
   - (ii) $w_i$를 $w_i a$로 바꾸는 $\operatorname{push}_{i, a}$($a$는 $\square$도 ${\blacktriangleright}$도 아닌 정수). 걸음 수는 $2$이다.
   - (iii) $w_i$의 마지막 글자를 지우는 $\operatorname{pop}_i$($w_i = \varepsilon$이면 그대로 둔다). 걸음 수는 $1$이다.
3. (이어 하기) $V, V' \subseteq \mathcal{W}_k$이고, $F$가 $V$ 위에서 걸음 수 $t_F$로, $G$가 $V'$ 위에서 걸음 수 $t_G$로 실행되며, $w \in \operatorname{dom} F$이면 $F(w) \in V'$이라 하자. $w \in \operatorname{dom} F$이고 $F(w) \in \operatorname{dom} G$일 때 정의되고 값이 $G(F(w))$인 부분함수 $G \circ F$는 $V$ 위에서 걸음 수 $t_F(w) + t_G(F(w))$로 실행된다.
4. (갈래) $A$는 입력 알파벳, $V \subseteq (A^*)^k$라 하자. $a \in A \cup \{{\blacktriangleright}\}$마다 $V_a = \{w \in V : \operatorname{top}(w_i) = a\}$이고 $F_a$가 $V_a$ 위에서 걸음 수 $t_a$로 실행된다고 하자. $\operatorname{top}(w_i) = a$이면 $F_a$를 하는 부분함수, 곧 $w \in V_a \cap \operatorname{dom} F_a$에서 값이 $F_a(w)$인 $F$는 $V$ 위에서 걸음 수 $1 + t_a(w)$로 실행된다.
5. (되풀이) $A$는 입력 알파벳, $V \subseteq (A^*)^k$, $R \subseteq A \cup \{{\blacktriangleright}\}$라 하자. $F$가 $V_R = \{w \in V : \operatorname{top}(w_i) \in R\}$ 위에서 걸음 수 $t$로 실행되고 값이 모두 $V$의 원소라 하자. $w \in V$에 대하여, $z_0 = w$이고 $0 \le j < m$이면 $z_j \in V_R \cap \operatorname{dom} F$, $z_{j+1} = F(z_j)$인 열 $z_0, \dots, z_m$을 $w$의 길이 $m$인 **사슬**이라 한다. $w$의 사슬로서 $z_m \notin V_R$인 것은 많아야 하나이고, 그런 사슬이 있을 때 정의되고 값이 $z_m$인 부분함수 $\operatorname{while}_{i, R}(F)$는 $V$ 위에서 걸음 수
   $$
   \begin{aligned}
   &t(z_0) + \cdots + t(z_{m-1}) \\
   &\quad + (m + 1)
   \end{aligned}
   $$
   로 실행된다. 정의되지 않는 것은 정확히, 어떤 사슬의 끝 $z_m$이 $V_R$의 원소이면서 $\operatorname{dom} F$의 원소가 아니거나, 모든 $m$에서 길이 $m$인 사슬이 있을 때이다.
6. (훑기) $A$는 입력 알파벳, $V \subseteq (A^*)^k$이고, $w \in V$이고 $u$가 $w_i$의 앞부분이면 $w_i$를 $u$로 바꾼 열도 $V$의 원소라 하자. $a \in A$마다 $F_a$가 $V$ 위에서 걸음 수 $t_a$로 실행되고, 값이 $V$의 원소이며, $F_a(w)$의 $i$번째 단어가 늘 $w_i$라 하자. "$w_i$가 빌 때까지, $w_i$의 마지막 글자 $a$를 지우고 $F_a$를 한다"는 부분함수, 곧 $w_i = b_1 \cdots b_n$일 때 $z_0 = w$에서 시작해 $j = 1, \dots, n$의 순서로 $z_{j-1}$의 $i$번째 단어의 마지막 글자 $b_{n+1-j}$를 지운 것을 $y_j$, $z_j = F_{b_{n+1-j}}(y_j)$로 두어 모두 정의될 때 값이 $z_n$인 것은 $V$ 위에서 걸음 수
   $$
   \begin{aligned}
   &t_{b_n}(y_1) + \cdots + t_{b_1}(y_n) \\
   &\quad + (n + 1)
   \end{aligned}
   $$
   로 실행된다. 끝날 때 $i$번째 단어는 $\varepsilon$이다.
7. (테이프 옮기기) $k' \ge 1$이고 $\sigma : \{1, \dots, k\} \to \{1, \dots, k'\}$가 단사라 하자.
   - (i) 테이프가 $k$개인 기계 $M$과 $M$의 글자의 집합을 포함하는 알파벳 $\Gamma'$에 대하여, 테이프가 $k'$개이고 글자의 집합이 $\Gamma'$, 상태의 집합과 처음 상태와 멈춤 상태의 집합이 $M$과 같으며 $(\varphi, \sigma)$로 $M$을 품는 기계 $M^\sigma$가 있다($\varphi(q) = q$).
   - (ii) $F$가 $V \subseteq \mathcal{W}_k$ 위에서 걸음 수 $t$로 실행된다고 하자. $V' \subseteq \mathcal{W}_{k'}$의 원소에 나오는 글자가 모두 어떤 입력 알파벳의 원소이고, $w \in V'$이면 $w \circ \sigma = (w_{\sigma(1)}, \dots, w_{\sigma(k)}) \in V$라 하자. $w \circ \sigma \in \operatorname{dom} F$일 때 정의되고, 값의 $\sigma(i)$번째 단어가 $F(w \circ \sigma)$의 $i$번째 단어, $\sigma$의 치역에 없는 $j$번째 단어가 $w_j$인 $F^\sigma$는 $V'$ 위에서 걸음 수 $t(w \circ \sigma)$로 실행된다.
8. (부품) $A$는 입력 알파벳, $V = (A^*)^k$이고, 아래에서 서로 다른 문자로 쓴 테이프의 번호는 서로 다르다고 하자.
   - (i) (단어 붙이기) $\square$도 ${\blacktriangleright}$도 아닌 정수로 된, 정해 둔 단어 $u$에 대하여 $w_i$를 $w_i u$로 바꾸기. $V$ 위에서 걸음 수 $2|u|$.
   - (ii) (비우기) $w_i$를 $\varepsilon$으로 바꾸기. $V$ 위에서 걸음 수 $|w_i| + 1$.
   - (iii) (뒤집어 옮기기) $J \subseteq \{1, \dots, k\} - \{i\}$이고 $J$의 원소가 $l$개일 때, $j \in J$마다 $w_j$를 $w_j \operatorname{rev}(w_i)$로 바꾸고 $w_i$를 $\varepsilon$으로 바꾸기. $V$ 위에서 걸음 수 $(2l + 1)|w_i| + 1$.
   - (iv) (복사) $w_j$를 $w_j w_i$로 바꾸기. $\{w \in V : w_s = \varepsilon\}$ 위에서 걸음 수 $8|w_i| + 2$. $s$는 빌려 쓰는 빈 테이프이고, 끝날 때 다시 비어 있다.
   - (v) (같은지 보기) $w_s = w_t = w_o = \varepsilon$인 $w \in V$ 위에서, $w_i = w_j$이면 $w_o$를 단어 $1$로, 아니면 단어 $0$으로 바꾸고 나머지를 그대로 두기. 걸음 수 $13|w_i| + 9|w_j| + 10$ 이하.
9. (처음 배치와 더미 배치) $A$는 입력 알파벳이라 하자.
   - (i) (끝으로) 테이프가 $k$개인 프로그램으로서, 모든 $w \in (A^*)^k$에서 $[\![q_0, w]\!]_0$에서 시작하면 $N + 2$걸음에 $[\![h, w]\!]$로 멈추는 것이 있다. $N$은 $|w_1|, \dots, |w_k|$ 가운데 가장 큰 것이다.
   - (ii) (처음으로) 테이프가 $k$개인 프로그램으로서, 모든 $w \in (A^*)^k$에서 $[\![q_0, w]\!]$에서 시작하면 $N + 1$걸음에 $[\![h, w]\!]_0$으로 멈추는 것이 있다.
   - (iii) (계산) $1 \le r \le k$이고 $A_1, \dots, A_r$가 $A$의 부분집합이며, $\vec{x} \in A_1^* \times \cdots \times A_r^*$마다 $\vec{x}$ 뒤에 $\varepsilon$을 $k - r$개 붙인 열을 $\hat{x}$라 하자. $F$가 이 $\hat{x}$ 전체의 집합 위에서 걸음 수 $t$로 실행된다고 하자. 그러면 테이프가 $k$개인 프로그램으로서, $\hat{x} \in \operatorname{dom} F$이면 $\vec{x}$의 처음 배치에서 $N + 2 + t(\hat{x})$걸음에 테이프 $i$가 $\operatorname{tape}(F(\hat{x})_i)$인 배치로 멈추고($1 \le i \le k$), $\hat{x} \notin \operatorname{dom} F$이면 멈추지 않는 것이 있다. 특히 $\hat{x}$가 모두 $\operatorname{dom} F$의 원소이고 $F(\hat{x})_k = f(\vec{x})$이며 길이가 $n$인 $\vec{x}$에서 $t(\hat{x}) \le T(n)$이면, 이 기계는 $f$를 $T(n) + n + 2$ 시간 안에 계산한다.
10. (칸의 수) (1)의 (i)의 $t$걸음 동안 테이프마다 쓴 칸의 수는 $M_j$의 계산에서와 같다. 따라서 (3)–(6)의 부분함수가 $w$에서 정의될 때, 그 프로그램이 멈출 때까지 테이프마다 쓴 칸의 수는 처음 머리의 자리에 $1$을 더한 수와, 차례로 이은 부품들의 계산에서 그 테이프에 쓴 칸의 수 가운데 가장 큰 것이다. $\operatorname{push}_{i, a}$는 테이프 $i$에서 $|w_i| + 2$칸을, $\operatorname{pop}_i$는 $|w_i| + 1$칸을 쓴다.
:::

:::english
Turing machines $M = (k, \Gamma, Q, q_0, H, \delta)$, data letters, configurations, $\operatorname{tape}$, $\operatorname{out}$, initial configurations $I_M$ and halting times are as in "Turing machine"; input alphabets, computing within a time and the number of cells used are as in "time and space of a Turing machine". Words are as in "languages and operations on languages", $\operatorname{rev}$ is as in "reversal and homomorphisms", and partial functions and $\operatorname{dom}$ are as in "extension order on partial functions". Below, $k \ge 1$ is the number of tapes, and $i$, $j$ are numbers of tapes. Integers $\ge 0$ are called numbers.

**Stack configurations.** $\mathcal{W}_k$ is the set of all sequences $w = (w_1, \dots, w_k)$ of $k$ words in the elements of $\mathbb{Z} - \{\square, {\blacktriangleright}\}$. For $w \in \mathcal{W}_k$ and a state $q$, the configuration in which tape $i$ is $\operatorname{tape}(w_i)$ and its head is at position $|w_i|$ is written $[\![q, w]\!]$ and called a **stack configuration**. The configuration with the same state and tapes and with all heads at position $0$ is written $[\![q, w]\!]_0$. The last letter of a word $u$ is written $\operatorname{top}(u)$, and $\operatorname{top}(\varepsilon) = {\blacktriangleright}$. In $[\![q, w]\!]$ the head of tape $i$ reads $\operatorname{top}(w_i)$.

**Running.** A machine with exactly one halting state is called a **program**, and its halting state is written $h$. The initial state may be $h$. Let $V \subseteq \mathcal{W}_k$, let $F$ be a partial function from $V$ to $\mathcal{W}_k$, and let $t$ be a function from $\operatorname{dom} F$ to numbers. A program $M$ with $k$ tapes **runs $F$ on $V$ in $t$ steps** if all letters occurring in elements of $V$ are data letters of $M$ and the following hold for all $w \in V$.
- If $w \in \operatorname{dom} F$, then $M$ halts from $[\![q_0, w]\!]$ exactly at time $t(w)$ in $[\![h, F(w)]\!]$.
- If $w \notin \operatorname{dom} F$, then $M$ does not halt from $[\![q_0, w]\!]$.

Nothing is said about $w$ outside $V$. If there is such an $M$, we say that $F$ **is run** on $V$ in $t$ steps. In that case, for $V' \subseteq V$, the restriction of $F$ to $V'$ is run on $V'$ in the same number of steps.

**Flow charts.** Let $m \ge 1$ and let $M_j = (k, \Gamma_j, Q_j, q_j, H_j, \delta_j)$ ($1 \le j \le m$) be machines with the same number of tapes. Let $E$ be a finite set of integers not containing $1, \dots, m$; its elements are called **exits**. A choice of $g(j, h) \in \{1, \dots, m\} \cup E$ for each $1 \le j \le m$ and $h \in H_j$ is a **flow chart**. It means: if $M_j$ halts in state $h$, go to $g(j, h)$. We require the following of a flow chart.
- (∗) If $q_j \in H_j$, then $g(j, q_j)$ is an exit or a $j'$ with $q_{j'} \notin H_{j'}$.

The following hold.

1. (Joining along a flow chart) Let a flow chart satisfying (∗) and $1 \le j_0 \le m$ be given, and let $\Gamma$ be an alphabet containing all of $\Gamma_1, \dots, \Gamma_m$. Then there are a machine $M$ with $k$ tapes, set of letters $\Gamma$ and set of halting states $E$, and a function $\alpha$ from $\{1, \dots, m\} \cup E$ to the states of $M$, with $\alpha(e) = e$ for $e \in E$ and $\alpha(j_0)$ the initial state of $M$, such that the following hold. Let $\tau$ be a sequence of $k$ tapes with letters from $\Gamma_j$ and $p$ a sequence of head positions.
   - (i) If $M_j$ halts from $(q_j, \tau, p)$ at time $t$ in $(h, \tau', p')$, then $M$ goes from $(\alpha(j), \tau, p)$ to $(\alpha(g(j, h)), \tau', p')$ in exactly $t$ steps. For $s < t$ the state after $s$ steps is not in $E$. For $s \le t$ the tapes and head positions after $s$ steps are the same as in the computation of $M_j$.
   - (ii) If $M_j$ does not halt from $(q_j, \tau, p)$, then $M$ does not halt from $(\alpha(j), \tau, p)$.
2. (Basic operations) Let $V \subseteq \mathcal{W}_k$, and let all letters occurring in elements of $V$ belong to some input alphabet. The following are run on $V$.
   - (i) $\operatorname{Id}(w) = w$, in $0$ steps.
   - (ii) $\operatorname{push}_{i, a}$, which replaces $w_i$ by $w_i a$ ($a$ an integer other than $\square$ and ${\blacktriangleright}$), in $2$ steps.
   - (iii) $\operatorname{pop}_i$, which deletes the last letter of $w_i$ (and changes nothing if $w_i = \varepsilon$), in $1$ step.
3. (Sequencing) Let $V, V' \subseteq \mathcal{W}_k$, let $F$ be run on $V$ in $t_F$ steps and $G$ on $V'$ in $t_G$ steps, and let $F(w) \in V'$ for $w \in \operatorname{dom} F$. The partial function $G \circ F$, defined when $w \in \operatorname{dom} F$ and $F(w) \in \operatorname{dom} G$ with value $G(F(w))$, is run on $V$ in $t_F(w) + t_G(F(w))$ steps.
4. (Branching) Let $A$ be an input alphabet and $V \subseteq (A^*)^k$. For each $a \in A \cup \{{\blacktriangleright}\}$ let $V_a = \{w \in V : \operatorname{top}(w_i) = a\}$ and let $F_a$ be run on $V_a$ in $t_a$ steps. The partial function $F$ that does $F_a$ if $\operatorname{top}(w_i) = a$, that is, with value $F_a(w)$ at $w \in V_a \cap \operatorname{dom} F_a$, is run on $V$ in $1 + t_a(w)$ steps.
5. (Looping) Let $A$ be an input alphabet, $V \subseteq (A^*)^k$ and $R \subseteq A \cup \{{\blacktriangleright}\}$. Let $F$ be run on $V_R = \{w \in V : \operatorname{top}(w_i) \in R\}$ in $t$ steps, with all values in $V$. For $w \in V$, a sequence $z_0, \dots, z_m$ with $z_0 = w$, and with $z_j \in V_R \cap \operatorname{dom} F$ and $z_{j+1} = F(z_j)$ for $0 \le j < m$, is called a **chain** of length $m$ of $w$. There is at most one chain of $w$ with $z_m \notin V_R$, and the partial function $\operatorname{while}_{i, R}(F)$, defined when there is such a chain and with value $z_m$, is run on $V$ in
   $$
   \begin{aligned}
   &t(z_0) + \cdots + t(z_{m-1}) \\
   &\quad + (m + 1)
   \end{aligned}
   $$
   steps. It is undefined exactly when the end $z_m$ of some chain lies in $V_R$ but not in $\operatorname{dom} F$, or there are chains of every length $m$.
6. (Sweeping) Let $A$ be an input alphabet and $V \subseteq (A^*)^k$, and suppose that replacing $w_i$ by a prefix $u$ of $w_i$ in $w \in V$ gives an element of $V$. For each $a \in A$ let $F_a$ be run on $V$ in $t_a$ steps, with values in $V$, and let the $i$-th word of $F_a(w)$ always be $w_i$. The partial function "until $w_i$ is empty, delete the last letter $a$ of $w_i$ and do $F_a$" is, for $w_i = b_1 \cdots b_n$, the following: start with $z_0 = w$; for $j = 1, \dots, n$ in this order let $y_j$ be $z_{j-1}$ with the last letter $b_{n+1-j}$ of its $i$-th word deleted, and $z_j = F_{b_{n+1-j}}(y_j)$; the value is $z_n$ if all of these are defined. It is run on $V$ in
   $$
   \begin{aligned}
   &t_{b_n}(y_1) + \cdots + t_{b_1}(y_n) \\
   &\quad + (n + 1)
   \end{aligned}
   $$
   steps. At the end the $i$-th word is $\varepsilon$.
7. (Moving tapes) Let $k' \ge 1$ and let $\sigma : \{1, \dots, k\} \to \{1, \dots, k'\}$ be injective.
   - (i) For a machine $M$ with $k$ tapes and an alphabet $\Gamma'$ containing the letters of $M$, there is a machine $M^\sigma$ with $k'$ tapes and set of letters $\Gamma'$, with the same states, initial state and halting states as $M$, that contains $M$ via $(\varphi, \sigma)$, where $\varphi(q) = q$.
   - (ii) Let $F$ be run on $V \subseteq \mathcal{W}_k$ in $t$ steps. Let $V' \subseteq \mathcal{W}_{k'}$, let all letters occurring in elements of $V'$ belong to some input alphabet, and let $w \circ \sigma = (w_{\sigma(1)}, \dots, w_{\sigma(k)}) \in V$ for $w \in V'$. Then $F^\sigma$, defined when $w \circ \sigma \in \operatorname{dom} F$, whose value has as $\sigma(i)$-th word the $i$-th word of $F(w \circ \sigma)$ and as $j$-th word $w_j$ for $j$ not in the range of $\sigma$, is run on $V'$ in $t(w \circ \sigma)$ steps.
8. (Parts) Let $A$ be an input alphabet and $V = (A^*)^k$, and let numbers of tapes written with different letters be different.
   - (i) (Appending a word) For a fixed word $u$ in integers other than $\square$ and ${\blacktriangleright}$, replace $w_i$ by $w_i u$. On $V$, in $2|u|$ steps.
   - (ii) (Clearing) Replace $w_i$ by $\varepsilon$. On $V$, in $|w_i| + 1$ steps.
   - (iii) (Moving in reverse) For $J \subseteq \{1, \dots, k\} - \{i\}$ with $l$ elements, replace $w_j$ by $w_j \operatorname{rev}(w_i)$ for each $j \in J$, and $w_i$ by $\varepsilon$. On $V$, in $(2l + 1)|w_i| + 1$ steps.
   - (iv) (Copying) Replace $w_j$ by $w_j w_i$. On $\{w \in V : w_s = \varepsilon\}$, in $8|w_i| + 2$ steps. Here $s$ is a borrowed empty tape, which is empty again at the end.
   - (v) (Testing equality) On the $w \in V$ with $w_s = w_t = w_o = \varepsilon$, replace $w_o$ by the word $1$ if $w_i = w_j$ and by the word $0$ otherwise, and leave everything else as it was. In at most $13|w_i| + 9|w_j| + 10$ steps.
9. (Initial and stack configurations) Let $A$ be an input alphabet.
   - (i) (To the ends) There is a program with $k$ tapes that, for all $w \in (A^*)^k$, started from $[\![q_0, w]\!]_0$ halts in $[\![h, w]\!]$ after $N + 2$ steps, where $N$ is the largest of $|w_1|, \dots, |w_k|$.
   - (ii) (To the start) There is a program with $k$ tapes that, for all $w \in (A^*)^k$, started from $[\![q_0, w]\!]$ halts in $[\![h, w]\!]_0$ after $N + 1$ steps.
   - (iii) (Computing) Let $1 \le r \le k$, let $A_1, \dots, A_r$ be subsets of $A$, and for $\vec{x} \in A_1^* \times \cdots \times A_r^*$ let $\hat{x}$ be $\vec{x}$ followed by $k - r$ copies of $\varepsilon$. Let $F$ be run on the set of all these $\hat{x}$ in $t$ steps. Then there is a program with $k$ tapes that, started from the initial configuration for $\vec{x}$, halts after $N + 2 + t(\hat{x})$ steps in a configuration whose tape $i$ is $\operatorname{tape}(F(\hat{x})_i)$ for $1 \le i \le k$ if $\hat{x} \in \operatorname{dom} F$, and does not halt if $\hat{x} \notin \operatorname{dom} F$. In particular, if all $\hat{x}$ lie in $\operatorname{dom} F$, $F(\hat{x})_k = f(\vec{x})$, and $t(\hat{x}) \le T(n)$ for $\vec{x}$ of length $n$, then this machine computes $f$ in time $T(n) + n + 2$.
10. (Cells) During the $t$ steps of (1)(i) the number of cells used on each tape is the same as in the computation of $M_j$. Hence, when a partial function of (3)–(6) is defined at $w$, the number of cells its program uses on a tape until it halts is the largest of the initial head position plus $1$ and the numbers of cells used on that tape in the computations of the parts joined one after another. $\operatorname{push}_{i, a}$ uses $|w_i| + 2$ cells on tape $i$, and $\operatorname{pop}_i$ uses $|w_i| + 1$.
:::

## 직관

전이표를 처음부터 끝까지 한 번에 적는 일은 금방 감당할 수 없게 됩니다. 이 항목은 작은 기계를 상자처럼 다루는 법을 정합니다. 상자마다 들어가는 문(처음 상태)이 하나, 나오는 문(멈춤 상태)이 몇 개 있고, 흐름표는 어느 나오는 문을 어느 상자의 들어가는 문에 이을지 적은 것입니다. (1)은 문과 문을 겹쳐 놓기만 하면 되고 복도를 걷는 데 드는 걸음은 없다고 말합니다. 조건 (∗)는 들어가자마자 나오는 상자끼리 꼬리를 물어 문을 정할 수 없게 되는 일을 막습니다.

머리를 단어의 끝에 두는 까닭은 테이프를 접시 더미처럼 쓰기 위해서입니다. 맨 위 접시만 보고, 맨 위에 하나 얹거나 맨 위에서 하나 내립니다. 그러면 테이프마다 단어 하나만 말하면 되고 머리의 자리는 따로 말하지 않아도 됩니다. 더미가 비었는지는 $\operatorname{top}$이 ${\blacktriangleright}$인지로 압니다.

접시를 하나씩 옮기면 순서가 뒤집힙니다. 그래서 복사는 두 번 옮깁니다. $i$에서 빈 더미 $s$로 뒤집어 옮기고, $s$에서 $i$와 $j$ 두 곳으로 다시 뒤집어 옮깁니다.

**처음부터 끝까지 따라가는 예.** 두 단어 $x_1$, $x_2$를 받아 $x_1 x_2$를 적는 기계를 만들어 봅시다. 테이프를 $4$개 두고 입력은 테이프 $1$, $2$에, 답은 테이프 $4$에, 테이프 $3$은 빌려 쓰는 빈 테이프로 합니다. 할 일은 이렇습니다.

- 머리를 끝으로 보낸다((9)의 (i)).
- 테이프 $1$을 테이프 $4$에 복사한다((8)의 (iv), $i = 1$, $j = 4$, $s = 3$).
- 테이프 $2$를 테이프 $4$에 복사한다((8)의 (iv), $i = 2$, $j = 4$, $s = 3$).

$x_1 = 01$, $x_2 = 1$이면 다음과 같이 됩니다. 복사는 뒤집어 옮기기 둘로 나누어 적었습니다.

| 한 일 | 걸음 | 단어 $w_1, w_2, w_3, w_4$ |
|---|---|---|
| (시작) | $0$ | $01,\ 1,\ \varepsilon,\ \varepsilon$ |
| 머리를 끝으로 | $4$ | $01,\ 1,\ \varepsilon,\ \varepsilon$ |
| $1$을 $3$으로 뒤집어 | $7$ | $\varepsilon,\ 1,\ 10,\ \varepsilon$ |
| $3$을 $1, 4$로 뒤집어 | $11$ | $01,\ 1,\ \varepsilon,\ 01$ |
| $2$를 $3$으로 뒤집어 | $4$ | $01,\ \varepsilon,\ 1,\ 01$ |
| $3$을 $2, 4$로 뒤집어 | $6$ | $01,\ 1,\ \varepsilon,\ 011$ |

모두 $32$걸음이고, 마지막 테이프에서 읽는 단어는 $011$입니다. 일반으로는 $N + 2 + (8|x_1| + 2) + (8|x_2| + 2)$걸음이므로 이 기계는 이어 붙이기를 $9n + 6$ 시간 안에 계산합니다. 상태를 하나도 적지 않고 답과 걸음 수를 모두 알았습니다.

되풀이((5))와 훑기((6))는 모두 "위를 보고, 할 일이 있으면 하고, 다시 위를 본다"입니다. 되풀이는 위에 있는 글자를 몸통이 바꾸지 않으면 끝나지 않을 수 있습니다. 훑기는 한 바퀴마다 글자를 하나 지우므로, 몸통이 늘 끝나면 반드시 끝나고 바퀴의 수는 처음 단어의 길이입니다.

## 증명

:::idea
(1)은 [[turing-machine|튜링 기계]]의 (5)이다. 큰 기계의 전이함수를, 상태 $q$가 $M_j$의 멈춤 상태가 아닐 때 $\delta_j$의 값에서 다음 상태만 이름을 바꾼 것으로 정하고, $M_j$의 멈춤 상태 $h$의 이름을 $g(j, h)$의 들어가는 상태로 한다. 나머지는 모두 흐름표를 하나씩 그려 (1)을 거듭 쓰는 일이다.
:::

:::hint
$M_j$의 상태를 큰 기계의 상태로 보내는 함수는 멈춤 상태에서 단사가 아니어도 된다. 튜링 기계의 (5)가 무엇을 요구하는지 보라.
:::

:::hint
되풀이의 흐름표에는 상자가 둘이면 된다. 테이프 $i$의 글자를 보고 그 글자를 이름으로 하는 상태로 멈추는 기계와 몸통이다.
:::

:::hint
훑기에서는 글자를 보는 기계가 그 글자를 지우기까지 한다.
:::

:::proof
정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. "튜링 기계의 (5)"는 [[turing-machine|튜링 기계]] 항목의 (5)를 뜻한다. 만드는 기계의 상태와 글자의 집합은 유한집합 유한 개의 합집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3에 의해 유한하다.

**(1)** $1 \le j \le m$과 $q \in Q_j - H_j$의 쌍마다 $E$의 원소가 아닌 정수 $\langle j, q \rangle$를, 다른 쌍에는 다른 정수가 되도록 정한다. $M$의 상태의 집합을 이 정수들과 $E$의 합집합으로 한다. $\alpha$를 다음과 같이 정한다. $e \in E$이면 $\alpha(e) = e$이다. $q_j \notin H_j$이면 $\alpha(j) = \langle j, q_j \rangle$이다. $q_j \in H_j$이면 $\alpha(j) = \alpha(g(j, q_j))$이고, (∗)에 의해 오른쪽은 앞의 두 줄에서 이미 정해졌다. $\varphi_j : Q_j \to Q$를 $q \notin H_j$이면 $\varphi_j(q) = \langle j, q \rangle$, $h \in H_j$이면 $\varphi_j(h) = \alpha(g(j, h))$로 정한다. 두 경우 모두 $\varphi_j(q_j) = \alpha(j)$이다.

$M$의 전이함수 $\delta$를 다음과 같이 정한다.
- 상태 $\langle j, q \rangle$와 $a \in \Gamma_j^k$에서 $\delta_j(q, a) = (q', b, d)$이면 $\delta(\langle j, q \rangle, a) = (\varphi_j(q'), b, d)$이다.
- 상태 $\langle j, q \rangle$와 $\Gamma_j^k$의 원소가 아닌 $a \in \Gamma^k$에서는 상태와 글자를 그대로 두고 머리를 움직이지 않는다.
- $e \in E$에서는 튜링 기계의 정의의 (다)를 따른다.

$\delta_j$가 (가), (나)를 만족하므로 $\delta$도 만족한다. $M$의 처음 상태는 $\alpha(j_0)$이다. 첫째 줄은 $M$이 $(\varphi_j, \sigma)$로 $M_j$를 품는다는 것이다($\sigma(i) = i$). $(\alpha(j), \tau, p)$는 $(q_j, \tau, p)$ 위에 있다.

(i) $s \le t$이면 튜링 기계의 (5)의 (i)에 의해 $M$의 $s$걸음 뒤의 배치는 $M_j$의 $s$걸음 뒤의 배치 위에 있다. 곧 테이프와 머리의 자리가 같고, 상태는 $M_j$의 상태의 $\varphi_j$에 의한 값이다. $s < t$이면 $M_j$의 상태가 $H_j$의 원소가 아니므로 $M$의 상태는 $\langle j, q \rangle$의 꼴이고 $E$의 원소가 아니다. $s = t$이면 상태는 $\varphi_j(h) = \alpha(g(j, h))$이다.

(ii) $q \in Q_j - H_j$이면 $\varphi_j(q) \notin E$이므로 튜링 기계의 (5)의 (iii)이다.

아래에서 흐름표를 쓸 때, 상자에는 번호 대신 이름을 붙인다. 이어 지는 상자들이 차례로 시각 $t_1, \dots, t_l$에 멈추면, (1)의 (i)을 거듭 쓰고 튜링 기계의 (1)의 둘째 식을 써서 $M$은 $t_1 + \cdots + t_l$걸음 뒤에 마지막 상자의 다음 곳에 이르고, 그것이 출구이면 정확히 그 시각에 멈춘다. 어느 상자에서 멈추지 않으면 (1)의 (ii)와 튜링 기계의 (2)의 (ii)에 의해 $M$도 멈추지 않는다. $\Gamma$는 부품들의 글자의 집합의 합집합으로 두면, 앞 상자가 남긴 단어의 글자가 다음 상자의 자료 글자라는 것만 보면 된다. 이것은 "$V$ 위에서 실행한다"의 정의에서 $V$의 원소에 나오는 글자가 자료 글자라는 것으로 나온다. 프로그램의 유일한 출구는 $h$로 쓴다.

**(2)** 나오는 글자의 알파벳을 $A$라 한다.
(i) 처음 상태가 $h$이고 상태가 하나뿐인, 글자의 집합이 $A \cup \{\square, {\blacktriangleright}\}$인 기계이다. (ii) 글자의 집합은 $A \cup \{a, \square, {\blacktriangleright}\}$이다. 처음 상태에서는 글자를 그대로 두고 테이프 $i$의 머리를 오른쪽으로 한 칸 옮기고, 다음 상태에서는 테이프 $i$에 $a$를 쓰고 움직이지 않고 $h$로 간다. 둘째 걸음에 테이프 $i$의 머리는 칸 $|w_i| + 1$에 있고, 거기 있던 $\square$가 $a$로 바뀐다. (iii) 처음 상태에서 테이프 $i$의 글자가 ${\blacktriangleright}$이면 그대로 두고, 아니면 $\square$를 쓰고 그 머리를 왼쪽으로 한 칸 옮기고, 두 경우 모두 $h$로 간다. $w_i \ne \varepsilon$이면 지운 칸은 $|w_i|$이고 머리는 $|w_i| - 1$로 간다. 말하지 않은 테이프는 모두 그대로 둔다. 말하지 않은 경우(둘째 상태에서 ${\blacktriangleright}$를 읽는 경우)에는 그대로 두고 움직이지 않고 $h$로 간다.

두 가지 기계를 더 만들어 둔다. $A$가 입력 알파벳일 때, **보는 기계** $\mathrm{L}_i$는 처음 상태가 $A \cup \{{\blacktriangleright}\}$의 원소가 아니고 멈춤 상태의 집합이 $A \cup \{{\blacktriangleright}\}$이며, 첫 걸음에 아무것도 바꾸지 않고 테이프 $i$에서 읽은 글자를 이름으로 하는 상태로 간다. **꺼내는 기계** $\mathrm{T}_i$는 같은 상태를 갖고, 첫 걸음에 테이프 $i$의 글자 $a$가 ${\blacktriangleright}$가 아니면 그 자리에 $\square$를 쓰고 왼쪽으로 한 칸 옮기면서 상태 $a$로 가고, ${\blacktriangleright}$이면 그대로 두고 상태 ${\blacktriangleright}$로 간다. 테이프 $i$에서 $\square$를 읽는 경우에는 그대로 두고 상태 ${\blacktriangleright}$로 간다. $w \in (A^*)^k$의 더미 배치에서 시작하면 두 기계는 한 걸음에 상태 $\operatorname{top}(w_i)$로 멈춘다.

**(3)** $F$와 $G$를 실행하는 프로그램을 $M_F$, $M_G$라 하자. $M_F$의 처음 상태가 멈춤 상태이면 모든 $w \in V$에서 $F(w) = w$이고 $t_F(w) = 0$이며 $V \subseteq V'$이므로 $M_G$가 바라는 프로그램이다. 아니면 상자 $M_F$, $M_G$와 흐름표 "$M_F$ 다음은 $M_G$, $M_G$ 다음은 $h$"를 쓴다. $M_F$의 처음 상태가 멈춤 상태가 아니므로 (∗)가 성립하고, 걸음 수는 (1)에서 나온다.

**(4)** 상자는 $\mathrm{L}_i$와 $a \in A \cup \{{\blacktriangleright}\}$마다의 $F_a$를 실행하는 프로그램이다. $\mathrm{L}_i$가 상태 $a$로 멈추면 $F_a$의 상자로 가고, $F_a$의 상자들은 모두 같은 출구 $h$로 간다. $\mathrm{L}_i$의 처음 상태는 멈춤 상태가 아니고 $F_a$의 다음은 출구이므로 (∗)가 성립한다. $w \in V_a$이면 한 걸음 뒤에 $F_a$의 상자에 같은 $w$로 들어간다.

**(5)** 사슬은 $w$와 $m$에서 하나로 정해진다($m$에 대한 [[mathematical-induction|귀납법]]). 길이 $m$인 사슬이 $z_m \notin V_R$이면 그보다 긴 사슬은 없고 짧은 사슬의 끝은 $V_R$의 원소이므로, 그런 사슬은 많아야 하나이다. 그런 사슬이 없다고 하자. 사슬의 끝이 언제나 $V_R \cap \operatorname{dom} F$의 원소이면 사슬을 늘 하나 늘릴 수 있으므로 모든 길이의 사슬이 있다. 아니면 어떤 사슬의 끝이 $V_R$의 원소이면서 $\operatorname{dom} F$의 원소가 아니다. 거꾸로 이 두 경우에는 끝이 $V_R$ 밖인 사슬이 없다.

상자는 $\mathrm{L}_i$와 $F$를 실행하는 프로그램이다. $\mathrm{L}_i$가 $a \in R$로 멈추면 $F$의 상자로, $a \notin R$로 멈추면 출구 $h$로 가고, $F$의 다음은 $\mathrm{L}_i$이다. $\mathrm{L}_i$의 처음 상태는 멈춤 상태가 아니므로 (∗)가 성립한다. $w$의 사슬 $z_0, \dots, z_m$이 있으면, $m$에 대한 귀납법으로 $M$은 $t(z_0) + \cdots + t(z_{m-1}) + m$걸음 뒤에 $z_m$의 더미 배치로 $\mathrm{L}_i$의 상자에 들어간다. $z_m \notin V_R$이면 한 걸음 더 들여 멈춘다. $z_m \in V_R - \operatorname{dom} F$이면 $F$의 상자에서 멈추지 않는다. 모든 $m$에서 길이 $m$인 사슬이 있으면, 들인 걸음이 $m$ 이상인 시각에 상태가 $h$가 아닌 일이 모든 $m$에서 있으므로 튜링 기계의 (2)의 (i)에 의해 멈추지 않는다.

**(6)** 상자는 $\mathrm{T}_i$와 $a \in A$마다의 $F_a$를 실행하는 프로그램이다. $\mathrm{T}_i$가 $a \in A$로 멈추면 $F_a$의 상자로, ${\blacktriangleright}$로 멈추면 출구 $h$로 가고, $F_a$의 다음은 모두 $\mathrm{T}_i$이다. (∗)는 (5)에서와 같이 성립한다. $z_{j-1}$의 $i$번째 단어는 $b_1 \cdots b_{n+1-j}$이다($F_a$가 $i$번째 단어를 바꾸지 않으므로). 따라서 $j \le n$이면 $z_{j-1}$에서 $\mathrm{T}_i$는 한 걸음에 $y_j$를 남기고 $F_{b_{n+1-j}}$의 상자로 가며, 가정에 의해 $y_j \in V$이다. $z_n$에서는 한 걸음에 출구로 간다. 걸음을 모두 더하면 적은 수이다. 어떤 $F_{b_{n+1-j}}(y_j)$가 정의되지 않으면 그 상자에서 멈추지 않는다.

**(7)** (i) $M = (k, \Gamma, Q, q_0, H, \delta)$라 하자. $q \in Q - H$이고 $a' \in (\Gamma')^{k'}$일 때, $a' \circ \sigma \in \Gamma^k$이고 $\delta(q, a' \circ \sigma) = (q_1, b, d)$이면 $q_1$로 가고, 테이프 $\sigma(i)$에 $b_i$를 쓰고 $d_i$만큼 움직이고, 나머지 테이프에는 읽은 글자를 그대로 쓰고 움직이지 않게 한다. $\sigma$가 단사이므로 이 값은 하나로 정해진다. $a' \circ \sigma \notin \Gamma^k$이면 상태와 글자를 그대로 두고 움직이지 않는다. 이것이 $M^\sigma$이다.

(ii) $F$를 실행하는 프로그램 $M$의 글자의 집합과 $V'$의 원소에 나오는 글자를 모두 포함하는 $\Gamma'$으로 $M^\sigma$를 만든다. $w \in V'$이면 $[\![q_0, w]\!]$는 $[\![q_0, w \circ \sigma]\!]$ 위에 있다. 튜링 기계의 (5)의 (i), (ii)에 의해, $w \circ \sigma \in \operatorname{dom} F$이면 시각 $t(w \circ \sigma)$에 $[\![h, F^\sigma(w)]\!]$로 멈추고, 그 전의 상태는 $h$가 아니다. 아니면 (5)의 (iii)에 의해 멈추지 않는다.

**(8)** (i) $\operatorname{push}$를 $|u|$번 이어 한다((2), (3)). $u = \varepsilon$이면 $\operatorname{Id}$이다.

(ii) 모든 $a$에서 $F_a = \operatorname{Id}$로 두고 훑는다. (6)의 걸음 수에서 $t_a = 0$이다.

(iii) $F_a$를 $j \in J$마다 $\operatorname{push}_{j, a}$를 번호의 순서로 이어 한 것으로 두고 훑는다. $t_a = 2l$이므로 걸음 수는 $2l|w_i| + |w_i| + 1$이다. $w_i = b_1 \cdots b_n$이면 $w_j$ 뒤에 $b_n, \dots, b_1$이 차례로 붙으므로 $w_j \operatorname{rev}(w_i)$가 된다.

(iv) $w_i$를 $s$로 뒤집어 옮기고, 이어서 $w_s$를 $i$와 $j$로 뒤집어 옮긴다. 첫 일 뒤에 $w_s = \operatorname{rev}(w_i)$이고 $i$번째 단어는 $\varepsilon$이다. 둘째 일 뒤에 $i$번째 단어는 $\operatorname{rev}(\operatorname{rev}(w_i)) = w_i$, $j$번째 단어는 $w_j w_i$이고([[reversal-and-homomorphisms-of-regular-languages|뒤집기와 준동형]]의 정의에서 두 번 뒤집으면 처음 단어이다), $s$번째 단어는 $\varepsilon$이다. 걸음 수는 $(3|w_i| + 1) + (5|w_i| + 1)$이다.

(v) $o$를 빌려 $w_i$를 $s$에, $w_j$를 $t$에 복사한다. $s$와 $t$를 뒤에서부터 견주고, $o$가 비어 있는 것을 "아직 다른 글자가 없었다"로 쓴다. 테이프 $s$를 다음 $F_a$로 훑는다. 이때 $V$를 $o$번째 단어의 글자까지 생각해 $A \cup \{0, 1\}$ 위의 단어로 잡는다.
- $o$의 끝 글자를 본다. ${\blacktriangleright}$가 아니면 아무것도 하지 않는다. ${\blacktriangleright}$이면 $t$의 끝 글자를 보아, $a$이면 $\operatorname{pop}_t$를 하고, 아니면 $\operatorname{push}_{o, 0}$을 한다.

$F_a$의 걸음 수는 갈래 둘과 $\operatorname{push}$ 하나, 곧 $1 + 1 + 2 = 4$ 이하이다. 훑은 뒤에 다음을 한다.
- $o$의 끝 글자를 본다. ${\blacktriangleright}$가 아니면 $t$를 비운다. ${\blacktriangleright}$이면 $t$의 끝 글자를 보아, ${\blacktriangleright}$이면 $\operatorname{push}_{o, 1}$을 하고, 아니면 $\operatorname{push}_{o, 0}$을 하고 $t$를 비운다.

$w_i$의 끝에서 $l$번째 글자와 $w_j$의 끝에서 $l$번째 글자가 차례로 견주어진다. 다르거나 $w_j$의 글자가 먼저 떨어지면 $o$에 $0$이 적히고 다시 바뀌지 않으며, 이때 $w_i \ne w_j$이다. 훑은 뒤에도 $o$가 비어 있으면 $w_i$는 $w_j$의 마지막 $|w_i|$글자이고 $t$에는 $w_j$의 처음 $|w_j| - |w_i|$글자가 남아 있으므로, $w_i = w_j$인 것은 정확히 $t$가 비었을 때이다. 걸음 수는 다음 넷의 합 이하이다.

| 한 일 | 걸음 수(이하) |
|---|---|
| $w_i$의 복사 | $8\lvert w_i \rvert + 2$ |
| $w_j$의 복사 | $8\lvert w_j \rvert + 2$ |
| $s$ 훑기 | $5\lvert w_i \rvert + 1$ |
| 마무리 | $1 + 1 + 2 + (\lvert w_j \rvert + 1)$ |

합은 $13|w_i| + 9|w_j| + 10$이다.

**(9)** (i) 상태가 $s$와 $h$인 다음 기계이다. $s$에서 모든 머리가 $\square$를 읽으면 모든 머리를 왼쪽으로 한 칸 옮기고 $h$로 간다. 아니면 $\square$가 아닌 글자를 읽은 머리만 오른쪽으로 한 칸 옮기고 $s$에 머문다. 글자는 늘 그대로 쓴다. 테이프 $i$의 머리는 칸 $0, 1, \dots, |w_i|$를 지나 $|w_i| + 1$걸음 뒤에 처음 $\square$를 만나고 거기 머문다. $N + 1$걸음 뒤에 모든 머리가 $\square$ 위에 있고, 한 걸음 더 들이면 테이프 $i$의 머리가 칸 $|w_i|$로 간다. $N + 1$걸음 전에는 가장 긴 단어의 머리가 $\square$를 읽지 않으므로 멈추지 않는다.

(ii) $s$에서 모든 머리가 ${\blacktriangleright}$를 읽으면 움직이지 않고 $h$로 가고, 아니면 ${\blacktriangleright}$가 아닌 글자를 읽은 머리만 왼쪽으로 한 칸 옮기는 기계이다. $N$걸음 뒤에 처음으로 모든 머리가 칸 $0$에 있고, 한 걸음 더 들여 멈춘다.

(iii) $\vec{x}$의 처음 배치는 $[\![q_0, \hat{x}]\!]_0$이다. (i)의 프로그램 다음에 $F$를 실행하는 프로그램을 이은 흐름표에 (1)을 쓴다. (i)의 처음 상태는 멈춤 상태가 아니므로 (∗)가 성립한다. 마지막 문장은 $N \le n$이고 $\operatorname{out}(\operatorname{tape}(u)) = u$이기 때문이다.

**(10)** 첫 문장은 (1)의 (i)의 마지막 문장이다. 이어진 계산에서 지나는 머리의 자리는 상자마다의 계산에서 지나는 자리를 모은 것이고, $\mathrm{L}_i$와 $\mathrm{T}_i$는 머리를 오른쪽으로 옮기지 않으므로 들어간 때의 자리보다 큰 자리에 가지 않는다. 들어간 때의 자리는 앞 상자가 멈춘 자리이거나 처음 자리이다. $\operatorname{push}$와 $\operatorname{pop}$은 (2)에서 본 대로이다.
:::

## 예시와 반례

:::example[마지막에 이어진 1 을 다른 테이프로 옮기기]
$k = 2$, $A = \{0, 1\}$이고, 되풀이 (5)를 $i = 1$, $R = \{1\}$과 몸통 "$\operatorname{pop}_1$을 하고 $\operatorname{push}_{2, 1}$을 한다"에 써 봅시다. 몸통의 걸음 수는 늘 $3$입니다. $w = (011, \varepsilon)$의 사슬은
$$
\begin{aligned}
&(011, \varepsilon),\ (01, 1),\ (0, 11)
\end{aligned}
$$
이고 마지막에서 $\operatorname{top}(0) = 0 \notin R$이므로 멈춥니다. $m = 2$이므로 걸음 수는 $3 + 3 + (2 + 1) = 9$입니다. $w = (0, \varepsilon)$이면 $m = 0$이고 한 걸음에 멈춥니다.
:::

:::example[견주기의 결과로 갈라지기]
(8)의 (v)는 답을 테이프 $o$의 글자로 남깁니다. 그 뒤에 테이프 $o$의 끝 글자로 갈래 (4)를 하면 "$w_i = w_j$이면 $F$, 아니면 $G$"를 하는 프로그램이 됩니다. $F$와 $G$의 앞에 $\operatorname{pop}_o$를 하나 두면 $o$도 다시 빕니다. 이렇게 상태로 갈라지는 대신 테이프에 적은 답으로 갈라지면, 견주는 부품의 안을 다시 들여다볼 필요가 없습니다.
:::

:::counterexample[끝나지 않는 되풀이]
몸통이 $\operatorname{Id}$이고 $R = \{1\}$이면 $\operatorname{top}(w_1) = 1$인 $w$에서 $z_j = w$인 사슬이 모든 길이로 있습니다. 그래서 $\operatorname{while}_{1, R}(\operatorname{Id})$는 거기서 정의되지 않고 프로그램은 멈추지 않습니다. 몸통의 걸음 수가 $0$이어도 바퀴마다 글자를 보는 데 한 걸음이 들므로, 기계는 한 자리에서 끝없이 걸음을 셉니다.
:::

:::counterexample[빌려 쓰는 테이프가 비어 있지 않으면]
(8)의 (iv)는 $w_s = \varepsilon$인 곳에서만 말합니다. $k = 3$, $i = 1$, $j = 2$, $s = 3$이고 $w = (0, \varepsilon, 1)$이면, 첫 일 뒤에 테이프 $3$의 단어는 $1 \cdot 0 = 10$이고, 그것을 뒤집어 옮기면 테이프 $1$과 $2$의 단어가 모두 $01$이 됩니다. 복사되어야 할 단어는 $0$이었습니다.
:::

## 확인 질문

:::check[테이프 i 의 단어를 테이프 j 로 순서를 지켜 옮기되 테이프 i 는 비우고 싶습니다. 부품을 어떻게 이으면 되고 몇 걸음이 들까요?]
빈 테이프 $s$를 빌려 $i$를 $s$로 뒤집어 옮기고, 다시 $s$를 $j$ 하나로 뒤집어 옮깁니다. 두 번 모두 (8)의 (iii)에서 $l = 1$이므로 $(3|w_i| + 1) + (3|w_i| + 1) = 6|w_i| + 2$걸음입니다. 복사보다 $2|w_i|$걸음이 적습니다.
:::

:::check[흐름표의 조건 (∗)를 빼면 무엇이 잘못될까요? 상자가 둘이고 둘 다 처음 상태가 멈춤 상태인 경우로 생각해 봅시다.]
첫 상자의 다음이 둘째 상자, 둘째 상자의 다음이 첫 상자이면 $\alpha(1) = \alpha(2)$이고 $\alpha(2) = \alpha(1)$이어서, 들어가는 상태가 무엇인지 정해지지 않습니다. 걸음을 하나도 쓰지 않고 상자 사이를 끝없이 도는 셈입니다.
:::
