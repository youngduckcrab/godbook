---
title: 신탁이 있는 튜링 기계
title_en: Oracle Turing Machine
aliases: [신탁 튜링 기계, 신탁, 오라클, 오라클 튜링 기계, 신탁 테이프, 묻는 단어, 상대화된 P 와 NP, 신탁 되풀이, oracle, oracle machine, query tape, relativized complexity classes, P relative to an oracle]
kind: definition
field: computer-science
msc: ["68Q15", "68Q04"]
level: undergrad
summary: 정해 둔 언어 B 에 단어가 속하는지를 한 걸음에 답해 주는 신탁을 튜링 기계에 붙이고, 그런 기계로 다항 시간에 결정되는 관계의 모임 P^B 와 그것을 검증기로 삼는 NP^B 를 정의한다. 계산은 물은 단어의 답에만 달려 있다는 것, 신탁을 쓰는 계산이 다항 시간 함수의 되풀이로 적힌다는 것, B 가 P 에 속하면 달라지는 것이 없다는 것을 증명하고, 신탁 기계와 지수의 쌍을 식으로 늘어놓는다.
requires: [turing-machine, time-and-space-of-a-turing-machine, building-turing-machines, polynomial-time-function, closure-of-polynomial-time-functions, bounded-recursion-on-notation, basic-polynomial-time-functions, polynomial-time-binary-arithmetic, class-np, polynomial-time-reduction, time-hierarchy-theorem, formal-language, prime-power-divisors, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:31801 (Oracle, oracle Turing machine), 31846 (Relativized classes), 31858 (NP 와 coNP 가 P^SAT 에 포함됨), 31873–31909 (신탁 기계를 따라가는 예), 32273–32281, 32325–32329 (연습문제); 22577 (Oracle and oracle Turing machine), 22646 (Turing reducibility generalizes mapping reducibility), 22656–22690 (둘의 차이)"
    checked: original
    note: "출처의 31801 줄의 정의는 물은 다음에 신탁 테이프를 지우고, 이 항목은 그대로 둔다. 출처는 NP^A 를 비결정적 신탁 기계로 정의하고, 이 항목은 P^B 에 속하는 검증기로 정의한다. (6)의 (v)는 환원을 계산하고 한 번 묻는 22646 줄의 증명과 같은 생각이다. (6)의 (ii)와 (iii)은 연습문제(32273–32281 줄)로도 있다. 예시 '두 번 묻는 되풀이'는 두 단어를 차례로 물어 하나라도 신탁에 있으면 수용하는 31873 줄의 예와 같은 발상이다. 확인 질문 '한 언어로 환원된다는 것과 그 언어를 신탁으로 써서 푼다는 것은 무엇이 다를까요?'는 22656–22690 줄의 설명, 곧 신탁 기계는 여러 번 묻고 답을 뒤집을 수도 있다는 것과 같은 내용이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/Oracle.lean:125 (interpret_id_congr), 248 (PWithOracle), 259 (NPWithOracle), 269 (P_subset_PWithOracle), 274 (NP_subset_NPWithOracle); Oracle/PolyTime.lean:69 (PWithOracle_eq_P), 75 (NPWithOracle_eq_NP); Oracle/Closure.lean:135 (mem_PWithOracle_self), 141 (PWithOracle_subset_NPWithOracle), 148 (PolyTimeReducible.mem_PWithOracle)"
    checked: original
    note: "Oracle/ 로 시작하는 파일도 Classes 폴더 아래에 있다. NP^B 를 검증기로 정의하는 것이 이 항목과 같다. (3)은 interpret_id_congr, (6)의 (iii), (iv), (v)는 나머지 정리들에 해당한다. 출처의 신탁은 답을 답 테이프에 적어 주고, 계산을 신탁에 묻는 프로그램으로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
튜링 기계, 배치, 멈춤 배치, 처음 배치, 자료 글자, $\operatorname{out}$은 [[turing-machine|튜링 기계]]의 것이고, 수, 입력 알파벳, $A_1^* \times \cdots \times A_r^*$과 그 원소 $\vec{x}$의 길이 $|\vec{x}|$, 다항식으로 유계는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. $\mathsf{FP}$, $\mathsf{P}$, 다항 상한은 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], $\le_{\mathrm{p}}$는 [[polynomial-time-reduction|다항 시간 환원]], 단어와 언어는 [[formal-language|언어와 언어의 연산]]의 것이다. $B$는 어떤 입력 알파벳 위의 언어이고, $r \ge 1$이고 $A_1, \dots, A_r$는 입력 알파벳, $X = A_1^* \times \cdots \times A_r^*$이다.

**신탁 튜링 기계.** 묶음
$$
\begin{aligned}
M = (&k, \Gamma, Q, q_0, H, \delta, \\
&q_?, q_{\mathrm{y}}, q_{\mathrm{n}})
\end{aligned}
$$
이 테이프가 $k$개인 **신탁 튜링 기계**(oracle Turing machine)라는 것은 다음이 성립한다는 것이다. $k \ge 2$이고 $M_\circ = (k, \Gamma, Q, q_0, H, \delta)$는 튜링 기계이다. $q_? \in Q - H$이고 $q_{\mathrm{y}}, q_{\mathrm{n}} \in Q$이다. 모든 $a \in \Gamma^k$에서 $\delta(q_?, a) = (q_{\mathrm{n}}, a, m)$이고 $m_1 = \cdots = m_k = 0$이다. $M_\circ$를 $M$의 **바탕 기계**, $q_?$를 **물음 상태**, $q_{\mathrm{y}}$와 $q_{\mathrm{n}}$을 **예 상태**와 **아니오 상태**, 마지막 테이프 $k$를 **신탁 테이프**(oracle tape)라 한다. 배치, 멈춤 배치, 처음 배치 $I_M$, 자료 글자는 $M_\circ$의 것이다.

**신탁을 쓰는 계산.** $M$의 배치 $c = (q, \tau, p)$에서 **$B$를 신탁으로 쓰는 다음 배치** $M^B(c)$는, $q = q_?$이고 $\operatorname{out}(\tau_k) \in B$이면 $(q_{\mathrm{y}}, \tau, p)$이고, 아니면 바탕 기계의 다음 배치 $M_\circ(c)$이다. 따라서 $q = q_?$이고 $\operatorname{out}(\tau_k) \notin B$이면 $M^B(c) = (q_{\mathrm{n}}, \tau, p)$이다. $q = q_?$일 때 $M$이 $c$에서 단어 $\operatorname{out}(\tau_k)$를 **묻는다**(queries)고 한다. 한 번 묻는 데 한 걸음이 들고, 테이프와 머리의 자리는 바뀌지 않는다. $\operatorname{out}(\tau_k)$는 신탁 테이프의 칸 $1$부터 첫 빈칸 앞까지의 단어이다. 첫 빈칸 뒤에 적힌 것은 묻는 단어에 들지 않는다. $B$의 단어에 나오지 않는 글자가 묻는 단어에 있으면 답은 "아니오"이다.

$(M^B)^t(c)$는 $M^B$를 $t$번 되풀이한 배치이다. 위첨자 $B$는 언어이고 거듭제곱이 아니다. "$M^B$가 $c$에서 멈춘다", "멈춘 시각", "$t$걸음 안에 멈춘다"는 튜링 기계의 정의에서 다음 배치를 $M^B$로 바꾼 것이다.

**$\mathsf{P}^B$와 $\mathsf{NP}^B$.** 서로 다른 두 상태 $q_+$, $q_-$에 대하여 $H = \{q_+, q_-\}$이고 $q_+$를 수용 상태, $q_-$를 거부 상태로 정한 신탁 튜링 기계를 **판정하는** 신탁 튜링 기계라 하자. 그런 $M$의 테이프가 $k \ge r + 1$개이고 $A_1, \dots, A_r$의 원소가 모두 $M$의 자료 글자라 하자. $M^B$가 $R \subseteq X$를 **$T$ 시간 안에 결정한다**는 것은, 모든 $\vec{x} \in X$에 대하여 $M^B$가 $I_M(\vec{x})$에서 $T(|\vec{x}|)$걸음 안에 멈추고, 멈춘 상태가 $\vec{x} \in R$이면 $q_+$, $\vec{x} \notin R$이면 $q_-$라는 것이다. 다항식으로 유계인 $T$와 이런 $M$이 있으면 $R \in \mathsf{P}^B$로 쓴다. $\mathsf{P}^B$는 이런 관계 $R$ 전체의 모임이고, $r = 1$이면 $R$은 언어이다.

언어 $L$이 $\mathsf{NP}^B$에 속한다는 것은, $L \subseteq A^*$인 입력 알파벳 $A$와 $\mathsf{P}^B$에 속하는 $R \subseteq A^* \times \{0, 1\}^*$, 수 $C$, $d$가 있어, 모든 $x \in A^*$에 대하여 $x \in L$인 것이 정확히 $|y| \le C|x|^d + C$이고 $R(x, y)$인 $y \in \{0, 1\}^*$가 있을 때라는 것이다.

**신탁 되풀이.** $D$, $F$가 입력 알파벳이고 $a : X \to D^*$, $s_0, s_1 : D^* \to D^*$, $u : D^* \to F^*$가 $\mathsf{FP}$의 원소이며 $G \subseteq D^*$가 $\mathsf{P}$에 속하고 $\pi$가 다항 상한이라 하자. $z \in D^*$에 대하여 $u(z) \in B$이면 $\sigma^B(z) = s_1(z)$, 아니면 $\sigma^B(z) = s_0(z)$로 두고, $z_0 = a(\vec{x})$, $z_{j+1} = \sigma^B(z_j)$로 둔다. 모든 $\vec{x} \in X$에서 $N = \pi(|\vec{x}|)$로 둘 때 다음 셋이 성립하면 $(a, s_0, s_1, u, G, \pi)$를 $R \subseteq X$의 $B$에 대한 **신탁 되풀이**(oracle iteration)라 한다.
- (가) $0 \le j \le N$이면 $|z_j| \le N$이다.
- (나) $z_{N+1} = z_N$이다.
- (다) $\vec{x} \in R$인 것은 정확히 $z_N \in G$일 때이다.

다음이 성립한다. $M$은 테이프가 $k$개인 신탁 튜링 기계, $c$는 $M$의 배치이고 $s, t \ge 0$이다.

1. (걸음)
   - (i) $M^B(c)$는 $M$의 배치이고, 테이프마다 머리는 많아야 한 칸 움직이며 머리가 있던 칸 말고는 글자가 바뀌지 않는다. $c$가 멈춤 배치이면 $M^B(c) = c$이다. $(M^B)^{s+t}(c) = (M^B)^t((M^B)^s(c))$이다.
   - (ii) (묻지 않는 동안은 보통 기계) $s < t$인 모든 $s$에서 $M_\circ^s(c)$의 상태가 $q_?$가 아니면, $s \le t$인 모든 $s$에서 $(M^B)^s(c) = M_\circ^s(c)$이다.
   - (iii) $M^\emptyset(c) = M_\circ(c)$이다.
2. (묻는 단어의 길이와 개수) $\vec{x} = (x_1, \dots, x_r)$가 $M$의 자료 글자의 단어의 열이고 $r \le k - 1$이라 하자. $M^B$가 $(M^B)^s(I_M(\vec{x}))$에서 단어 $v$를 물으면 $|v| \le s$이다. 따라서 $s < t$인 시각 $s$에 묻는 단어는 모두 길이가 $t$보다 작고, 그런 단어 전체의 집합은 원소가 $t$개 이하이다.
3. (물은 단어에만 달려 있다) $B'$도 어떤 입력 알파벳 위의 언어라 하자. $s < t$이고 $M^B$가 $(M^B)^s(c)$에서 단어 $v$를 물을 때마다 "$v \in B$인 것은 정확히 $v \in B'$일 때이다"가 성립하면, $s \le t$인 모든 $s$에서 $(M^{B'})^s(c) = (M^B)^s(c)$이다. 특히 (2)의 $\vec{x}$에 대하여, 길이가 $t$보다 작은 단어 가운데 $B$에 속하는 것과 $B'$에 속하는 것이 같으면 $s \le t$인 모든 $s$에서 $(M^{B'})^s(I_M(\vec{x})) = (M^B)^s(I_M(\vec{x}))$이다.
4. (배치를 단어로) $\Gamma$의 글자 $b$마다 글자 $\hat{b}$를, $Q$의 상태 $q$마다 글자 $\hat{q}$를 정하되, 이들은 모두 서로 다르고 $\#$과도 다른, $0$ 이상인 정수라 하자. 이 글자들과 $\#$으로 된 알파벳을 $D_M$이라 한다. $K = (K_1, \dots, K_k)$가 수의 열이고 $K_i \ge p_i$이며 $j > K_i$이면 $\tau_i(j) = \square$일 때, 배치 $c = (q, \tau, p)$에 대하여 $D_M$ 위의 단어
   $$
   \begin{aligned}
   &\hat{q} \# \lambda_1 \# \rho_1 \# \cdots \# \lambda_k \# \rho_k
   \end{aligned}
   $$
   를 $c$의 **더미 부호**라 한다. $\lambda_i$는 테이프 $i$의 칸 $0, 1, \dots, p_i$의 글자를, $\rho_i$는 칸 $K_i, K_i - 1, \dots, p_i + 1$의 글자를 이 순서로 읽어 $\hat{b}$로 바꾸어 적은 단어이다. $M$만으로 정해지고 $B$와 상관없는 $\mathsf{FP}$의 원소 $\operatorname{step}_0, \operatorname{step}_1 : D_M^* \to D_M^*$와 $\operatorname{ask} : D_M^* \to (\Gamma - \{\square, {\blacktriangleright}\})^*$가 있어 다음이 성립한다.
   - (i) $r \le k - 1$이고 $A_1, \dots, A_r$의 원소가 모두 $M$의 자료 글자이면, $\vec{x} \in X$에서 값이 $I_M(\vec{x})$의 더미 부호이고 길이가 $|\vec{x}| + 3k + 1$인 $\mathsf{FP}$의 원소 $\operatorname{start}$가 있다.
   - (ii) $e$가 $c$의 더미 부호이면 $\operatorname{ask}(e) = \operatorname{out}(\tau_k)$이다. 이 단어가 $B$에 속하면 $\operatorname{step}_1(e)$가, 아니면 $\operatorname{step}_0(e)$가 $M^B(c)$의 더미 부호이다. $|\operatorname{step}_0(e)|$와 $|\operatorname{step}_1(e)|$는 $|e| + k$ 이하이다. $c$가 멈춤 배치이면 $\operatorname{step}_0(e) = \operatorname{step}_1(e) = e$이다.
   - (iii) $q \in Q$마다, 첫 글자가 $\hat{q}$인 단어 전체의 언어는 $\mathsf{P}$에 속한다.
5. (다항 시간 함수로 적기) $R \subseteq X$가 $\mathsf{P}^B$에 속하는 것은 정확히 $R$의 $B$에 대한 신탁 되풀이가 있을 때이다.
6. ($\mathsf{P}^B$와 $\mathsf{NP}^B$의 성질)
   - (i) (알파벳) $R \subseteq X$이고 $R \subseteq X' = A_1'^* \times \cdots \times A_r'^*$이면, $X$의 부분집합으로서 $R \in \mathsf{P}^B$인 것과 $X'$의 부분집합으로서 $R \in \mathsf{P}^B$인 것은 같다.
   - (ii) (여집합과 대입) $R \subseteq X$가 $\mathsf{P}^B$에 속하면 $X - R \in \mathsf{P}^B$이다. $l \ge 1$이고 $R \subseteq E_1^* \times \cdots \times E_l^*$가 $\mathsf{P}^B$에 속하며 $g_j : X \to E_j^*$가 $\mathsf{FP}$의 원소이면($E_j$는 입력 알파벳, $1 \le j \le l$), $R(g_1(\vec{x}), \dots, g_l(\vec{x}))$인 $\vec{x}$ 전체는 $\mathsf{P}^B$에 속한다. 특히 $L \le_{\mathrm{p}} K$이고 $K \in \mathsf{P}^B$이면 $L \in \mathsf{P}^B$이다.
   - (iii) (포함) $\mathsf{P}$에 속하는 $R \subseteq X$는 $\mathsf{P}^B$에 속한다. $\mathsf{P}^B$에 속하는 언어는 $\mathsf{NP}^B$에 속한다. $\mathsf{NP} \subseteq \mathsf{NP}^B$이다.
   - (iv) (쉬운 신탁) $B \in \mathsf{P}$이면 $R \subseteq X$가 $\mathsf{P}^B$에 속하는 것과 $\mathsf{P}$에 속하는 것은 같고, $\mathsf{NP}^B = \mathsf{NP}$이다. 특히 $\mathsf{P}^\emptyset = \mathsf{P}$이고 $\mathsf{NP}^\emptyset = \mathsf{NP}$이다.
   - (v) (신탁에 한 번 묻기) $B \in \mathsf{P}^B$이다. 따라서 $L \le_{\mathrm{p}} B$이면 $L \in \mathsf{P}^B$이다.
   - (vi) (신탁의 여집합) $B \subseteq E^*$이고 $E$가 입력 알파벳이면 $\mathsf{P}^{E^* - B} = \mathsf{P}^B$이고 $\mathsf{NP}^{E^* - B} = \mathsf{NP}^B$이다.
7. (늘어놓기) 판정하는 신탁 튜링 기계 $M$과 수 $d$의 쌍 $(M, d)$ 전체의 집합에서 $\{0, 1\}^*$로 가는 단사 $\kappa$를 다음과 같이 정한다. 먼저 정수의 열을 적는다. $d$, $k$, $\Gamma$의 원소의 개수와 $\Gamma$의 원소들(작은 것부터), $Q$의 원소의 개수와 $Q$의 원소들(작은 것부터), $q_0$, $q_+$, $q_-$, $q_?$, $q_{\mathrm{y}}$, $q_{\mathrm{n}}$을 차례로 적고, 이어서 $(q, a) \in Q \times \Gamma^k$를 $q, a_1, \dots, a_k$의 순서로 견주어 작은 것부터 늘어놓고 $\delta(q, a) = (q', b, m)$마다 $q', b_1, \dots, b_k, m_1, \dots, m_k$를 적는다. 정수 $i$에 $i \ge 0$이면 $\nu(i) = 2i$, $i < 0$이면 $\nu(i) = -2i - 1$을 대응시키고, 적은 열이 $i_1, \dots, i_l$일 때
   $$
   \begin{aligned}
   &\kappa(M, d) \\
   &\quad = 1^{\nu(i_1)} 0\, 1^{\nu(i_2)} 0 \cdots 1^{\nu(i_l)} 0
   \end{aligned}
   $$
   으로 둔다. $M_{\ast}$는 $k = 2$, $\Gamma = \{\square, {\blacktriangleright}\}$, $Q = \{1, 2, 3\}$, $q_0 = q_? = 1$, $q_+ = 2$, $q_- = q_{\mathrm{y}} = q_{\mathrm{n}} = 3$인, 하나뿐인 판정하는 신탁 튜링 기계라 하자. $\operatorname{word}(j)$가 [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 것일 때, $j \ge 1$에 대하여 $\kappa(M, d) = \operatorname{word}(j)$인 $(M, d)$가 있으면 그것을, 없으면 $(M_{\ast}, 0)$을 $(M_j, d_j)$로 쓴다.
   - (i) $\kappa$는 단사이다. 판정하는 신탁 튜링 기계와 수의 쌍은 모두 열 $(M_1, d_1), (M_2, d_2), \dots$에 한 번 이상 나온다.
   - (ii) $L \subseteq A^*$이고 $A$가 입력 알파벳이라 하자. $L \in \mathsf{P}^B$인 것은 정확히, $A$의 원소가 모두 $M_j$의 자료 글자이고 $M_j^B$가 $A$ 위의 언어 $L$을 $(n + 2)^{d_j}$ 시간 안에 결정하는 $j \ge 1$이 있을 때이다. 이 열은 $B$와 상관없이 정해진다.
:::

:::english
Turing machines, configurations, halting configurations, initial configurations, data letters and $\operatorname{out}$ are as in "Turing machine"; numbers, input alphabets, $A_1^* \times \cdots \times A_r^*$ and the length $|\vec{x}|$ of its elements, and polynomially bounded functions are as in "time and space of a Turing machine". $\mathsf{FP}$, $\mathsf{P}$ and polynomial upper bounds are as in "polynomial-time function", $\mathsf{NP}$ as in "certificates and the class NP", $\le_{\mathrm{p}}$ as in "polynomial-time reduction", words and languages as in "languages and operations on languages". $B$ is a language over some input alphabet, $r \ge 1$, $A_1, \dots, A_r$ are input alphabets, and $X = A_1^* \times \cdots \times A_r^*$.

**Oracle Turing machines.** A tuple
$$
\begin{aligned}
M = (&k, \Gamma, Q, q_0, H, \delta, \\
&q_?, q_{\mathrm{y}}, q_{\mathrm{n}})
\end{aligned}
$$
is an **oracle Turing machine** with $k$ tapes if the following hold. $k \ge 2$ and $M_\circ = (k, \Gamma, Q, q_0, H, \delta)$ is a Turing machine. $q_? \in Q - H$ and $q_{\mathrm{y}}, q_{\mathrm{n}} \in Q$. For all $a \in \Gamma^k$ we have $\delta(q_?, a) = (q_{\mathrm{n}}, a, m)$ with $m_1 = \cdots = m_k = 0$. We call $M_\circ$ the **underlying machine** of $M$, $q_?$ the **query state**, $q_{\mathrm{y}}$ and $q_{\mathrm{n}}$ the **yes state** and the **no state**, and the last tape $k$ the **oracle tape**. Configurations, halting configurations, the initial configuration $I_M$ and data letters are those of $M_\circ$.

**Computing with an oracle.** For a configuration $c = (q, \tau, p)$ of $M$, the **next configuration with oracle $B$**, written $M^B(c)$, is $(q_{\mathrm{y}}, \tau, p)$ if $q = q_?$ and $\operatorname{out}(\tau_k) \in B$, and otherwise the next configuration $M_\circ(c)$ of the underlying machine. Hence $M^B(c) = (q_{\mathrm{n}}, \tau, p)$ if $q = q_?$ and $\operatorname{out}(\tau_k) \notin B$. When $q = q_?$ we say that $M$ **queries** the word $\operatorname{out}(\tau_k)$ at $c$. A query takes one step and changes neither the tapes nor the head positions. $\operatorname{out}(\tau_k)$ is the word on the oracle tape from cell $1$ up to just before the first blank. What is written after the first blank is not part of the queried word. If the queried word contains a letter that does not occur in the words of $B$, the answer is "no".

$(M^B)^t(c)$ is the configuration obtained by iterating $M^B$ $t$ times. The superscript $B$ is a language, not an exponent. "$M^B$ halts from $c$", "halting time" and "halts within $t$ steps" are obtained from the definition of Turing machines by taking $M^B$ as the next configuration.

**$\mathsf{P}^B$ and $\mathsf{NP}^B$.** An oracle Turing machine with $H = \{q_+, q_-\}$ for two distinct states $q_+$, $q_-$, where $q_+$ is designated as the accepting and $q_-$ as the rejecting state, is called a **deciding** oracle Turing machine. Let $M$ be such a machine with $k \ge r + 1$ tapes, and let all elements of $A_1, \dots, A_r$ be data letters of $M$. We say that $M^B$ **decides $R \subseteq X$ in time $T$** if for every $\vec{x} \in X$ the machine $M^B$ halts from $I_M(\vec{x})$ within $T(|\vec{x}|)$ steps, in the state $q_+$ if $\vec{x} \in R$ and in the state $q_-$ if $\vec{x} \notin R$. If there are a polynomially bounded $T$ and such an $M$, we write $R \in \mathsf{P}^B$. $\mathsf{P}^B$ is the class of all such relations $R$; for $r = 1$, $R$ is a language.

A language $L$ belongs to $\mathsf{NP}^B$ if there are an input alphabet $A$ with $L \subseteq A^*$, a relation $R \subseteq A^* \times \{0, 1\}^*$ in $\mathsf{P}^B$ and numbers $C$, $d$ such that for every $x \in A^*$ we have $x \in L$ if and only if there is $y \in \{0, 1\}^*$ with $|y| \le C|x|^d + C$ and $R(x, y)$.

**Oracle iterations.** Let $D$, $F$ be input alphabets, let $a : X \to D^*$, $s_0, s_1 : D^* \to D^*$ and $u : D^* \to F^*$ be elements of $\mathsf{FP}$, let $G \subseteq D^*$ belong to $\mathsf{P}$, and let $\pi$ be a polynomial upper bound. For $z \in D^*$ put $\sigma^B(z) = s_1(z)$ if $u(z) \in B$ and $\sigma^B(z) = s_0(z)$ otherwise, and put $z_0 = a(\vec{x})$, $z_{j+1} = \sigma^B(z_j)$. We call $(a, s_0, s_1, u, G, \pi)$ an **oracle iteration** for $R \subseteq X$ with respect to $B$ if for all $\vec{x} \in X$, with $N = \pi(|\vec{x}|)$, the following three conditions hold.
- (a) $|z_j| \le N$ for $0 \le j \le N$.
- (b) $z_{N+1} = z_N$.
- (c) $\vec{x} \in R$ if and only if $z_N \in G$.

The following hold. $M$ is an oracle Turing machine with $k$ tapes, $c$ is a configuration of $M$, and $s, t \ge 0$.

1. (Steps)
   - (i) $M^B(c)$ is a configuration of $M$; on each tape the head moves by at most one cell, and no letter changes except in the cell where the head was. If $c$ is a halting configuration, then $M^B(c) = c$. We have $(M^B)^{s+t}(c) = (M^B)^t((M^B)^s(c))$.
   - (ii) (An ordinary machine while it does not query) If the state of $M_\circ^s(c)$ is not $q_?$ for all $s < t$, then $(M^B)^s(c) = M_\circ^s(c)$ for all $s \le t$.
   - (iii) $M^\emptyset(c) = M_\circ(c)$.
2. (Length and number of queried words) Let $\vec{x} = (x_1, \dots, x_r)$ be a sequence of words in data letters of $M$ with $r \le k - 1$. If $M^B$ queries the word $v$ at $(M^B)^s(I_M(\vec{x}))$, then $|v| \le s$. Hence all words queried at times $s < t$ have length less than $t$, and the set of these words has at most $t$ elements.
3. (Only the queried words matter) Let $B'$ also be a language over some input alphabet. If, whenever $s < t$ and $M^B$ queries a word $v$ at $(M^B)^s(c)$, we have $v \in B$ if and only if $v \in B'$, then $(M^{B'})^s(c) = (M^B)^s(c)$ for all $s \le t$. In particular, for $\vec{x}$ as in (2), if $B$ and $B'$ contain the same words of length less than $t$, then $(M^{B'})^s(I_M(\vec{x})) = (M^B)^s(I_M(\vec{x}))$ for all $s \le t$.
4. (Configurations as words) Assign a letter $\hat{b}$ to each letter $b$ of $\Gamma$ and a letter $\hat{q}$ to each state $q$ of $Q$, all of them pairwise distinct integers that are at least $0$ and different from $\#$. Let $D_M$ be the alphabet consisting of these letters and $\#$. Let $K = (K_1, \dots, K_k)$ be a sequence of numbers with $K_i \ge p_i$ and $\tau_i(j) = \square$ for $j > K_i$. Then the word
   $$
   \begin{aligned}
   &\hat{q} \# \lambda_1 \# \rho_1 \# \cdots \# \lambda_k \# \rho_k
   \end{aligned}
   $$
   over $D_M$ is called a **stack code** of the configuration $c = (q, \tau, p)$. Here $\lambda_i$ is the word obtained by reading the letters of the cells $0, 1, \dots, p_i$ of tape $i$, and $\rho_i$ the word obtained by reading those of the cells $K_i, K_i - 1, \dots, p_i + 1$, in this order, writing $\hat{b}$ for $b$. There are elements $\operatorname{step}_0, \operatorname{step}_1 : D_M^* \to D_M^*$ and $\operatorname{ask} : D_M^* \to (\Gamma - \{\square, {\blacktriangleright}\})^*$ of $\mathsf{FP}$, determined by $M$ alone and independent of $B$, such that the following hold.
   - (i) If $r \le k - 1$ and all elements of $A_1, \dots, A_r$ are data letters of $M$, then there is an element $\operatorname{start}$ of $\mathsf{FP}$ whose value at $\vec{x} \in X$ is a stack code of $I_M(\vec{x})$ of length $|\vec{x}| + 3k + 1$.
   - (ii) If $e$ is a stack code of $c$, then $\operatorname{ask}(e) = \operatorname{out}(\tau_k)$. If this word belongs to $B$, then $\operatorname{step}_1(e)$ is a stack code of $M^B(c)$; otherwise $\operatorname{step}_0(e)$ is. $|\operatorname{step}_0(e)|$ and $|\operatorname{step}_1(e)|$ are at most $|e| + k$. If $c$ is a halting configuration, then $\operatorname{step}_0(e) = \operatorname{step}_1(e) = e$.
   - (iii) For each $q \in Q$, the language of all words with first letter $\hat{q}$ belongs to $\mathsf{P}$.
5. (Writing with polynomial-time functions) $R \subseteq X$ belongs to $\mathsf{P}^B$ if and only if there is an oracle iteration for $R$ with respect to $B$.
6. (Properties of $\mathsf{P}^B$ and $\mathsf{NP}^B$)
   - (i) (Alphabets) If $R \subseteq X$ and $R \subseteq X' = A_1'^* \times \cdots \times A_r'^*$, then $R \in \mathsf{P}^B$ as a subset of $X$ if and only if $R \in \mathsf{P}^B$ as a subset of $X'$.
   - (ii) (Complements and substitution) If $R \subseteq X$ belongs to $\mathsf{P}^B$, then $X - R \in \mathsf{P}^B$. If $l \ge 1$, $R \subseteq E_1^* \times \cdots \times E_l^*$ belongs to $\mathsf{P}^B$ and $g_j : X \to E_j^*$ are elements of $\mathsf{FP}$ (where the $E_j$ are input alphabets, $1 \le j \le l$), then the set of all $\vec{x}$ with $R(g_1(\vec{x}), \dots, g_l(\vec{x}))$ belongs to $\mathsf{P}^B$. In particular, if $L \le_{\mathrm{p}} K$ and $K \in \mathsf{P}^B$, then $L \in \mathsf{P}^B$.
   - (iii) (Inclusions) Every $R \subseteq X$ in $\mathsf{P}$ belongs to $\mathsf{P}^B$. Every language in $\mathsf{P}^B$ belongs to $\mathsf{NP}^B$. We have $\mathsf{NP} \subseteq \mathsf{NP}^B$.
   - (iv) (Easy oracles) If $B \in \mathsf{P}$, then $R \subseteq X$ belongs to $\mathsf{P}^B$ if and only if it belongs to $\mathsf{P}$, and $\mathsf{NP}^B = \mathsf{NP}$. In particular, $\mathsf{P}^\emptyset = \mathsf{P}$ and $\mathsf{NP}^\emptyset = \mathsf{NP}$.
   - (v) (Asking the oracle once) $B \in \mathsf{P}^B$. Hence $L \le_{\mathrm{p}} B$ implies $L \in \mathsf{P}^B$.
   - (vi) (The complement as an oracle) If $B \subseteq E^*$ for an input alphabet $E$, then $\mathsf{P}^{E^* - B} = \mathsf{P}^B$ and $\mathsf{NP}^{E^* - B} = \mathsf{NP}^B$.
7. (Enumeration) We define an injection $\kappa$ from the set of all pairs $(M, d)$ of a deciding oracle Turing machine $M$ and a number $d$ to $\{0, 1\}^*$ as follows. First we write a sequence of integers. We write, in order, $d$, $k$, the number of elements of $\Gamma$ and the elements of $\Gamma$ (in increasing order), the number of elements of $Q$ and the elements of $Q$ (in increasing order), $q_0$, $q_+$, $q_-$, $q_?$, $q_{\mathrm{y}}$, $q_{\mathrm{n}}$; then we list the $(q, a) \in Q \times \Gamma^k$ in increasing order, comparing $q, a_1, \dots, a_k$ in this order, and for each $\delta(q, a) = (q', b, m)$ we write $q', b_1, \dots, b_k, m_1, \dots, m_k$. To an integer $i$ we assign $\nu(i) = 2i$ if $i \ge 0$ and $\nu(i) = -2i - 1$ if $i < 0$, and if the sequence written is $i_1, \dots, i_l$, we put
   $$
   \begin{aligned}
   &\kappa(M, d) \\
   &\quad = 1^{\nu(i_1)} 0\, 1^{\nu(i_2)} 0 \cdots 1^{\nu(i_l)} 0 .
   \end{aligned}
   $$
   Let $M_{\ast}$ be the unique deciding oracle Turing machine with $k = 2$, $\Gamma = \{\square, {\blacktriangleright}\}$, $Q = \{1, 2, 3\}$, $q_0 = q_? = 1$, $q_+ = 2$, $q_- = q_{\mathrm{y}} = q_{\mathrm{n}} = 3$. With $\operatorname{word}(j)$ as in "arithmetic of binary words", for $j \ge 1$ we write $(M_j, d_j)$ for the pair $(M, d)$ with $\kappa(M, d) = \operatorname{word}(j)$ if there is one, and for $(M_{\ast}, 0)$ otherwise.
   - (i) $\kappa$ is injective. Every pair of a deciding oracle Turing machine and a number occurs at least once in the sequence $(M_1, d_1), (M_2, d_2), \dots$.
   - (ii) Let $L \subseteq A^*$ for an input alphabet $A$. Then $L \in \mathsf{P}^B$ if and only if there is $j \ge 1$ such that all elements of $A$ are data letters of $M_j$ and $M_j^B$ decides the language $L$ over $A$ in time $(n + 2)^{d_j}$. The sequence does not depend on $B$.
:::

## 직관

문제를 푸는 사람 옆에, 어떤 한 종류의 물음에는 무엇이든 바로 답해 주는 사람이 앉아 있다고 해 봅시다. 답을 어떻게 아는지는 묻지 않습니다. 푸는 사람은 물음을 종이에 적어 보여 주고 "예"나 "아니오"를 듣습니다. 이 도움을 받으면 무엇을 빨리 풀 수 있을까요? 답해 주는 사람이 신탁이고, 그가 아는 한 종류의 물음이 언어 $B$입니다. 종이가 신탁 테이프이고, 종이를 내미는 것이 물음 상태로 들어가는 것입니다. 묻는 데는 한 걸음밖에 들지 않지만, 종이에 적는 데는 글자마다 걸음이 듭니다.

기계와 신탁은 따로 정해집니다. 기계 $M$은 유한한 표이고, 같은 $M$에 $B$를 바꾸어 끼우면 다른 계산이 됩니다. $M^B$라는 표기에서 $M$이 하는 일은 그대로이고 "예" 상태와 "아니오" 상태 가운데 어디로 가는지만 $B$가 정합니다. 그래서 (3)이 성립합니다. 두 신탁이 실제로 물은 단어에서 같은 답을 하면, 기계는 어느 신탁이 붙어 있는지 알 수 없습니다. $t$걸음 동안 물을 수 있는 단어는 $t$개 이하이고 길이도 $t$보다 짧으므로((2)), 아주 많은 단어에 대해서는 신탁이 무엇이라 답하든 계산이 달라지지 않습니다.

(4)와 (5)는 신탁 기계에 대한 말을 다항 시간 함수에 대한 말로 바꾸는 사전입니다. 배치를 단어로 적을 때, 테이프를 머리가 있는 자리에서 둘로 잘라 두 더미로 적습니다. 머리가 읽는 글자가 왼쪽 더미의 맨 위에 있으므로, 한 걸음은 더미의 맨 위 글자 한두 개를 고치는 일이 됩니다. 신탁 되풀이는 이 배치의 단어를 $z_j$라 하고 한 걸음을 $\sigma^B$라 한 것입니다. 거꾸로 이런 되풀이가 있으면 신탁 기계를 만들 수 있으므로, (6)은 기계를 새로 만들지 않고 함수만으로 증명합니다.

신탁이 스스로 다항 시간에 답할 수 있는 언어이면 도움이 되지 않습니다. 묻는 대신 직접 계산하면 되기 때문입니다((6)의 (iv)). 도움이 되는지 궁금한 것은 $B$가 어려운 언어일 때입니다.

## 성질의 증명

:::proof
[[turing-machine|튜링 기계]]의 번호는 "TM", [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS", [[building-turing-machines|튜링 기계 이어 붙이기]]의 번호는 "BT", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 번호는 "BR", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 번호는 "BA"를 붙여 인용한다. 합성과 자리 바꾸기는 CL (1), (2), 경우 나누기는 CL (3), 논리 연산과 대입은 CL (4)에 의하며 다시 적지 않는다. 상수, 사영, 이어 붙이기, $\operatorname{rev}$, 같음은 PF (6)에 의한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다루고, 거듭제곱의 지수법칙은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)이다. 다항 상한 $P$는 TS (2)의 (iv)에 의해 단조이고, $C \ge 1$이므로 $P(n) \ge 1$이다. 다항식으로 유계인 함수들의 합, 곱, 합성은 TS (2)의 (ii), (iii)에 의해 다항식으로 유계이고, 그런 함수 유한 개는 TS (2)의 (iv)에 의해 한 다항 상한 이하이다.

**(1)** (i) $q \ne q_?$이거나 $\operatorname{out}(\tau_k) \notin B$이면 $M^B(c) = M_\circ(c)$이므로 앞의 두 주장은 TM (1)과 TM (3)의 (i)이다. $q = q_?$이고 $\operatorname{out}(\tau_k) \in B$이면 상태만 바뀐다. 멈춤 배치에서는 $q_? \notin H$이므로 상태가 $q_?$가 아니고, $M^B(c) = M_\circ(c) = c$이다. 마지막 식은 $t$에 대한 [[mathematical-induction|귀납법]]으로 나온다. $t = 0$이면 양쪽이 $(M^B)^s(c)$로 같고, $t$에서 성립하면 양쪽에 $M^B$를 한 번 더 한다.

(ii) $s$에 대한 귀납법을 쓴다. $s = 0$이면 둘 다 $c$이다. $s < t$이고 $(M^B)^s(c) = M_\circ^s(c)$이면 이 배치의 상태가 $q_?$가 아니므로 다음 배치도 같다.

(iii) $\operatorname{out}(\tau_k) \in \emptyset$인 일은 없다.

**(2)** $(M^B)^s(I_M(\vec{x}))$의 신탁 테이프를 $\tau^s$, 그 머리의 자리를 $p^s$라 하자. $s$에 대한 귀납법으로, $p^s \le s$이고 $j \ge s$, $j \ge 1$인 모든 $j$에서 $\tau^s(j) = \square$임을 보인다. $r \le k - 1$이므로 $\tau^0 = \operatorname{tape}(\varepsilon)$이고 $p^0 = 0$이어서 $s = 0$에서 성립한다. $s$에서 성립하면 (1)의 (i)에 의해 $p^{s+1} \le s + 1$이고, $j \ge s + 1$이면 $j \ne p^s$이므로 $\tau^{s+1}(j) = \tau^s(j) = \square$이다.

따라서 $s \ge 1$이면 칸 $s$가 빈칸이므로 $|\operatorname{out}(\tau^s)| \le s - 1$이고, $s = 0$이면 $\operatorname{out}(\tau^0) = \varepsilon$이다. 어느 때나 길이가 $s$ 이하이다. 한 시각에 묻는 단어는 많아야 하나이므로 $s < t$인 시각에 묻는 단어는 $t$개 이하이다.

**(3)** $s$에 대한 귀납법을 쓴다. $s = 0$이면 둘 다 $c$이다. $s < t$이고 $(M^{B'})^s(c) = (M^B)^s(c) = c'$이라 하자. $c'$의 상태가 $q_?$가 아니면 다음 배치는 둘 다 $M_\circ(c')$이다. $q_?$이면 $c'$에서 묻는 단어 $v$가 $B$에 속하는 것과 $B'$에 속하는 것이 같으므로 다음 배치가 같다. 둘째 문장은, (2)에 의해 $s < t$인 시각에 묻는 단어의 길이가 $t$보다 작다는 것에서 나온다.

**(4)** $\hat{\Gamma} = \{\hat{b} : b \in \Gamma\}$, $\hat{Q} = \{\hat{q} : q \in Q\}$라 하자. 더미 부호는 단어 $2k + 1$개 $\hat{q}, \lambda_1, \rho_1, \dots, \lambda_k, \rho_k$를 $\#$으로 묶은 단어이다. CL (8)의 (i)과 (iii)에 의해, 이 $2k + 1$개의 단어에 대한 함수로 정하고 묶은 단어가 아닌 곳에서 값을 $\varepsilon$으로 정하면 된다. $|\lambda_i| + |\rho_i| = K_i + 1$이다.

(i) $\lambda_i = \hat{{\blacktriangleright}}$이고, $i \le r$이면 $\rho_i$는 $\operatorname{rev}(x_i)$의 글자 $b$를 $\hat{b}$로 바꾼 것, $i > r$이면 $\rho_i = \varepsilon$으로 둔다. $K_i$는 $|x_i|$ 또는 $0$이다. BF (1)의 (iii)에 의해 이 함수는 $\mathsf{FP}$의 원소이고, 길이는 $1 + 2k + (|\vec{x}| + k)$이다.

(ii) $\lambda_i$의 마지막 글자는 머리가 읽는 글자 $\tau_i(p_i)$를 나타낸다. $\hat{Q} \cup \hat{\Gamma}$ 위의 단어 $2k + 1$개 $\mu, \lambda_1, \rho_1, \dots, \lambda_k, \rho_k$에 대하여 $\operatorname{step}_0$을 다음과 같이 정한다. $\mu = \hat{q}$이고 모든 $i$에서 $\lambda_i$의 마지막 글자가 $\hat{a_i}$인 $q \in Q$, $a \in \Gamma^k$가 있으면, $\delta(q, a) = (q', b, m)$이라 하고 $\lambda_i$에서 마지막 글자를 지운 단어를 $\lambda_i^-$라 할 때 $\mu$를 $\hat{q'}$으로 바꾸고 $\lambda_i$, $\rho_i$를 다음 단어로 바꾼다.

| $m_i$ | $\lambda_i$를 바꾼 것 | $\rho_i$를 바꾼 것 |
|---|---|---|
| $0$ | $\lambda_i^- \hat{b_i}$ | $\rho_i$ |
| $-1$ | $\lambda_i^-$ | $\rho_i \hat{b_i}$ |
| $1$ | $\lambda_i^- \hat{b_i} g_i$ | $\rho_i$에서 마지막 글자를 지운 것 |

여기서 $g_i$는 $\rho_i \ne \varepsilon$이면 $\rho_i$의 마지막 글자이고 $\rho_i = \varepsilon$이면 $\hat{\square}$이다. 그런 $q$, $a$가 없으면 값을 $\varepsilon$으로 한다. $\operatorname{step}_1$은 $q = q_?$일 때 $q'$을 $q_{\mathrm{y}}$로 바꾸는 것 말고는 같다. $(q, a)$는 유한 개이고, 경우를 나누는 조건과 바꾸는 단어는 BF (1)의 (i), (ii)와 PF (6)에 의해 각각 $\mathsf{P}$와 $\mathsf{FP}$의 원소이므로, CL (3)에 의해 두 함수는 $\mathsf{FP}$의 원소이다.

$e$가 $c = (q, \tau, p)$의 더미 부호라 하자. 위의 $(q, a)$는 $c$의 상태와 읽는 글자이다. $m_i = -1$이면 튜링 기계의 조건 (가)에 의해 $a_i \ne {\blacktriangleright}$이므로 $p_i \ge 1$이고 $\lambda_i^- \ne \varepsilon$은 칸 $0, \dots, p_i - 1$을 적은 것이다. $m_i = 1$이면 $g_i$는 칸 $p_i + 1$의 글자를 나타낸다. $\rho_i = \varepsilon$이면 $K_i = p_i$이어서 그 칸이 빈칸이기 때문이다. 그러므로 $\operatorname{step}_0(e)$는 $K_i$를 그대로 두거나, $m_i = 1$이고 $K_i = p_i$일 때 $K_i + 1$로 늘린, $M_\circ(c)$의 더미 부호이고 길이는 $|e| + k$ 이하이다. $\operatorname{step}_1(e)$는 상태가 $q_?$이면 $(q_{\mathrm{y}}, \tau, p)$의, 아니면 $M_\circ(c)$의 더미 부호이다. 앞의 경우에는 첫 글자만 바뀌므로 길이가 $|e|$이고, 뒤의 경우에는 $\operatorname{step}_0(e)$와 같으므로 길이가 $|e| + k$ 이하이다. $M^B$의 정의와 견주면 (ii)의 둘째 문장이다. $c$가 멈춤 배치이면 $q' = q$, $b = a$, $m_i = 0$이고 $q \ne q_?$이므로 두 값이 모두 $e$이다.

$\operatorname{ask}$는 $\lambda_k \operatorname{rev}(\rho_k)$에서 첫 글자를 지우고, $\operatorname{before}_{\hat{\square}}$를 하고, $b$가 자료 글자이면 $\hat{b}$를 $b$로, 다른 글자는 $\varepsilon$으로 보내는 준동형을 한 것으로 정한다. BF (1), CL (7)에 의해 $\mathsf{FP}$의 원소이다. $e$가 $c$의 더미 부호이면 $\lambda_k \operatorname{rev}(\rho_k)$는 신탁 테이프의 칸 $0, 1, \dots, K_k$를 적은 것이다. 칸 $1, \dots, K_k$에는 ${\blacktriangleright}$가 없고, 그 가운데 빈칸이 없으면 칸 $K_k + 1$이 첫 빈칸이다. 따라서 값은 $\operatorname{out}(\tau_k)$이다.

(iii)은 BF (1)의 (i)과 CL (4)이다.

**(5)** *기계에서 되풀이로.* 테이프가 $k$개인 $M$에 대하여 $M^B$가 $R$을 다항식으로 유계인 $T$ 시간 안에 결정한다고 하자. $T(n) + n + 3k + 1 + k\,T(n) \le \pi(n)$인 다항 상한 $\pi$를 잡고, (4)의 함수로 $a = \operatorname{start}$, $s_0 = \operatorname{step}_0$, $s_1 = \operatorname{step}_1$, $u = \operatorname{ask}$로 두고, 첫 글자가 $\hat{q_+}$인 단어 전체의 언어를 $G$라 한다. $n = |\vec{x}|$라 하자. (4)의 (ii)에 의해 $z_j$는 $(M^B)^j(I_M(\vec{x}))$의 더미 부호이고, $j \ge T(n)$이면 이 배치가 멈춤 배치이므로 $z_{j+1} = z_j$이다. 따라서 모든 $j$에서 $|z_j| \le n + 3k + 1 + k\,T(n) \le \pi(n)$이고 (가)와 (나)가 성립한다. $z_{\pi(n)}$은 멈춘 배치의 더미 부호이므로 (다)도 성립한다.

*되풀이에서 기계로.* $(a, s_0, s_1, u, G, \pi)$가 $R$의 $B$에 대한 신탁 되풀이라 하자. $\vec{x}$에서 값이 $1^{\pi(|\vec{x}|)}$인 함수는 BF (2)의 (iv)에 의해 $\mathsf{FP}$의 원소이다. 이 함수와 $a$, $s_0$, $s_1$, $u$, $\chi_G$의 깨끗한 프로그램이 PF (2)에 의해 있다. 이들이 빌려 쓰는 테이프의 개수 가운데 가장 큰 것과 $1$ 가운데 크거나 같은 쪽을 $\beta$라 하고 $k = r + 5 + \beta$로 둔다. 테이프 $1, \dots, r$는 입력, $r + 1$은 $z$, $r + 2$는 남은 횟수, $r + 3$은 새 값, $r + 4$는 판정, $r + 5, \dots, r + 4 + \beta$는 빌려 쓰는 테이프이고, $k$가 신탁 테이프이다. 모든 $A_i$와 $D$, $F$, $\{0, 1\}$을 합친 입력 알파벳을 $A$라 하고, 다음 꼴의 $w \in (A^*)^k$ 전체를 $V$라 하자. $w_i \in A_i^*$($i \le r$), $w_{r+1} \in D^*$, $w_{r+2} \in \{1\}^*$, $w_k \in F^*$이고 나머지는 $\varepsilon$이다.

테이프가 $k$개인 다음 일곱 기계를 잡는다.
- $G_1$은 BT (9)의 (i)의, 머리를 끝으로 옮기는 프로그램이다.
- $G_2$는 $(\vec{x}, \varepsilon, \dots, \varepsilon)$에서 $w_{r+1} = a(\vec{x})$, $w_{r+2} = 1^{\pi(|\vec{x}|)}$, $w_k = u(w_{r+1})$로 차례로 바꾸는 프로그램이다.
- $G_3$과 $G_4$는 $V$ 위에서 다음을 차례로 하는 프로그램이다. $s$는 $G_3$에서 $s_1$, $G_4$에서 $s_0$이다. $w_{r+3} = s(w_{r+1})$로 바꾸고, 테이프 $r + 1$을 비우고, 테이프 $r + 3$을 테이프 $r + 1$에 복사하고, 테이프 $r + 3$과 $k$를 비우고, $w_k = u(w_{r+1})$로 바꾸고, 테이프 $r + 2$의 마지막 글자를 지운다. 값은 다시 $V$의 원소이다.
- $G_5$는 테이프 $r + 2$에서 읽는 글자가 ${\blacktriangleright}$이면 멈춤 상태 $2$로, 아니면 멈춤 상태 $3$으로 한 걸음에 가고 테이프와 머리를 그대로 두는 기계이다.
- $G_6$은 $V$ 위에서 $w_{r+4} = \chi_G(w_{r+1})$로 바꾸는 프로그램이다.
- $G_7$은 테이프 $r + 4$에서 읽는 글자가 $1$이면 상태 $2$로, 아니면 상태 $3$으로 가는, $G_5$와 같은 꼴의 기계이다.

$G_2$, $G_3$, $G_4$, $G_6$은 PF (3), BT (2)의 (iii), BT (8)의 (ii), (iv), BT (3)에 의해 있다. 이들을 다음 흐름표로 잇는다. 출구는 $8$, $9$, $10$이다. $G_1$에서 $G_2$로, $G_2$에서 $8$로 간다. $G_3$과 $G_4$에서 $G_5$로 간다. $G_5$에서는 상태 $2$이면 $G_6$으로, $3$이면 $8$로 간다. $G_6$에서 $G_7$로 가고, $G_7$에서는 상태 $2$이면 $9$로, $3$이면 $10$으로 간다.

BT의 조건 (∗)를 확인한다. $G_1$은 $2$걸음 이상 걸리고 $G_5$와 $G_7$은 한 걸음 걸리므로 처음 상태가 멈춤 상태가 아니다. $G_2$ 다음은 출구이고, $G_3$, $G_4$, $G_6$ 다음은 $G_5$나 $G_7$이다. BT (1)에 의해 멈춤 상태의 집합이 $\{8, 9, 10\}$인 기계 $W$와 함수 $\alpha$가 있다. $W$의 처음 상태는 $\alpha(1)$이다.

$W$에서 신탁 튜링 기계 $M$을 만든다. 멈춤 상태를 $\{9, 10\}$으로 하고 $q_+ = 9$, $q_- = 10$, $q_? = 8$, $q_{\mathrm{y}} = \alpha(3)$, $q_{\mathrm{n}} = \alpha(4)$로 두며, 전이함수는 $\delta(8, a) = (\alpha(4), a, (0, \dots, 0))$으로 바꾸는 것 말고는 $W$의 것이다. $W$의 상태가 $8$이 아닌 배치에서 $M_\circ$와 $W$의 다음 배치는 같다. 그러므로 (1)의 (ii)와 BT (1)의 (i)에 의해, $M^B$는 $\alpha(j)$에서 시작하면 $G_j$의 계산을 그대로 하고 흐름표가 정한 곳의 상태에 이른다. 그 사이에 상태 $8$, $9$, $10$은 나오지 않는다.

$\vec{x} \in X$, $n = |\vec{x}|$, $N = \pi(n)$이라 하자. $N \ge 1$이다. $M^B$는 $I_M(\vec{x})$에서 $G_1$과 $G_2$를 하고 상태 $8$에 이른다. 이때 테이프는 더미 배치이고 $w_{r+1} = z_0$, $w_{r+2} = 1^N$, $w_k = u(z_0)$이다. $0 \le j < N$이고 $w_{r+1} = z_j$, $w_{r+2} = 1^{N-j}$, $w_k = u(z_j)$인 $V$의 원소의 더미 배치로 상태 $8$에 있다고 하자. 묻는 단어는 $\operatorname{out}(\operatorname{tape}(u(z_j))) = u(z_j)$이므로, 한 걸음 뒤 $u(z_j) \in B$이면 $G_3$, 아니면 $G_4$를 시작하고, 테이프와 머리는 그대로이다. 어느 쪽이든 끝나면 $w_{r+1} = z_{j+1}$, $w_{r+2} = 1^{N-j-1}$, $w_k = u(z_{j+1})$이다. $j + 1 < N$이면 $G_5$가 상태 $8$로 보내고, $j + 1 = N$이면 $G_6$으로 보낸다. $G_6$ 다음에 테이프 $r + 4$의 단어는 $z_N \in G$이면 $1$, 아니면 $0$이다. $G_7$에 의해 $M^B$는 (다)에 따라 $\vec{x} \in R$이면 $q_+$로, 아니면 $q_-$로 멈춘다.

*시간.* $G_1$은 $n + 2$걸음 이하이다. (가)에 의해 도중의 $z_j$($j \le N$)는 길이가 $N$ 이하이고, PF (1)에 의해 다항 상한 $P_u$가 있어 $|u(z_j)| \le P_u(N)$이다. 테이프 $r + 2$의 단어도 길이가 $N$ 이하이다. PF (3)과 BT (8)의 걸음 수에 넣으면, $G_2$를 하는 데와 $G_6$을 하는 데, $G_3$이나 $G_4$를 한 번 하는 데 드는 걸음 수는 각각 $j$와 상관없이 $n$의 다항식으로 유계인 함수 이하이다. $G_3$, $G_4$, $G_5$와 물음은 모두 합해 $3N$번이고 $N = \pi(n)$이므로, 전체 걸음 수도 다항식으로 유계인 함수 이하이다. 따라서 $R \in \mathsf{P}^B$이다.

**(6)** (5)에 의해 신탁 되풀이로 말한다. (나)에서 $\sigma^B(z_N) = z_N$이므로 $j \ge N$이면 $z_j = z_N$이다. 이것을 (라)라 하자.

(i) $X$의 부분집합으로서 $R \in \mathsf{P}^B$이고 $(a, s_0, s_1, u, G, \pi)$가 신탁 되풀이라 하자. $D$에 없는 $0$ 이상인 정수 $\ell$을 잡고 $D' = D \cup \{\ell\}$로 둔다. $\vec{x} \in X'$에서 $\vec{x} \in X$이면 $a'(\vec{x}) = a(\vec{x})$, 아니면 $a'(\vec{x}) = \ell$로 둔다. $i = 0, 1$에 대하여 $z \in D^*$이면 $s_i'(z) = s_i(z)$, $u'(z) = u(z)$이고, $z \in D'^* - D^*$이면 $s_i'(z) = z$, $u'(z) = \varepsilon$으로 둔다. CL (6)과 PF (4)에 의해 이들은 $\mathsf{FP}$의 원소이고, $G$는 $D'^*$의 부분집합으로서도 $\mathsf{P}$에 속한다. $\vec{x} \in X \cap X'$이면 $z_j$는 전과 같다. $\vec{x} \in X' - X$이면 $z_j$는 모두 $\ell$이고, 길이가 $1 \le \pi(|\vec{x}|)$이며, $\ell \notin G$이고 $\vec{x} \notin R$이다. 따라서 $(a', s_0', s_1', u', G, \pi)$는 $X'$의 부분집합 $R$의 신탁 되풀이이다. $X$와 $X'$을 바꾸면 거꾸로도 성립한다.

(ii) $G$를 $D^* - G$로 바꾸면 $X - R$의 신탁 되풀이이다. 대입의 경우, $(a, s_0, s_1, u, G, \pi)$가 $R$의 신탁 되풀이라 하자. $a'(\vec{x}) = a(g_1(\vec{x}), \dots, g_l(\vec{x}))$로 둔다. PF (1)에 의해 $|g_1(\vec{x})| + \cdots + |g_l(\vec{x})| \le P(|\vec{x}|)$인 다항 상한 $P$가 있고, $\pi(P(n)) \le \pi'(n)$인 다항 상한 $\pi'$이 있다. $N = \pi(|g_1(\vec{x})| + \cdots + |g_l(\vec{x})|)$, $N' = \pi'(|\vec{x}|)$라 하면 $\pi$가 단조이므로 $N \le N'$이다. (라)에 의해 $j \ge N$이면 $z_j = z_N$이므로 모든 $j$에서 $|z_j| \le N \le N'$이고 $z_{N'+1} = z_{N'} = z_N$이다. 따라서 $(a', s_0, s_1, u, G, \pi')$은 구하는 신탁 되풀이이다. $L \le_{\mathrm{p}} K$인 경우는 $l = r = 1$이고 $g_1$이 환원하는 함수인 것이다.

(iii) $R \in \mathsf{P}$이면 $a = \chi_R$, $s_0(z) = s_1(z) = z$, $u(z) = \varepsilon$, $G = \{1\}$, $\pi(n) = n + 1$로 둔다. 모든 $z_j$가 $\chi_R(\vec{x})$이고 길이가 $1$이다. 언어 $L \subseteq A^*$가 $\mathsf{P}^B$에 속하면, $R = \{(x, y) \in A^* \times \{0, 1\}^* : x \in L\}$은 (ii)의 대입에 의해 $\mathsf{P}^B$에 속한다. $C = d = 0$으로 두면 $y = \varepsilon$만 남으므로 $L \in \mathsf{NP}^B$이다. $L \in \mathsf{NP}$이면 그 검증기의 관계가 $\mathsf{P}$에, 따라서 $\mathsf{P}^B$에 속하므로 $L \in \mathsf{NP}^B$이다.

(iv) $B \in \mathsf{P}$이고 $(a, s_0, s_1, u, G, \pi)$가 $R$의 신탁 되풀이라 하자. CL (6)과 PF (4)에 의해 $B \cap F^*$는 $F^*$의 부분집합으로서 $\mathsf{P}$에 속하므로, 경우를 나누어 $\sigma^B \in \mathsf{FP}$이다. $v \in \{1\}^*$, $\vec{x} \in X$에 대하여 $f(\varepsilon, \vec{x}) = a(\vec{x})$로 두고, $f(v1, \vec{x})$는 $|\sigma^B(f(v, \vec{x}))| \le \pi(|\vec{x}|)$이면 $\sigma^B(f(v, \vec{x}))$, 아니면 $\varepsilon$으로 둔다. BF (2)의 (iv)와 BF (4)의 (i)에 의해 재귀의 재료는 $\mathsf{FP}$의 원소이고, (가)의 $j = 0$에 의해 늘 $|f(v, \vec{x})| \le \pi(|\vec{x}|) \le \pi(|v| + |\vec{x}|)$이다. BR (1)에 의해 $f \in \mathsf{FP}$이다. (가)에 의해 $j \le \pi(|\vec{x}|)$이면 $f(1^j, \vec{x}) = z_j$이므로, $\vec{x} \in R$인 것은 정확히 $f(1^{\pi(|\vec{x}|)}, \vec{x}) \in G$일 때이고 $R \in \mathsf{P}$이다. 거꾸로는 (iii)이다. $\mathsf{NP}^B$의 정의에서 $R \in \mathsf{P}^B$를 $R \in \mathsf{P}$로 바꾼 것이 $\mathsf{NP}$의 정의이므로 $\mathsf{NP}^B = \mathsf{NP}$이다. PF (6)의 (iv)에 의해 $\emptyset \in \mathsf{P}$이다.

(v) $B \subseteq E^*$라 하자. $E$에 없고 서로 다른, $0$ 이상인 정수 $\ell_0$, $\ell_1$을 잡고 $D = E \cup \{\ell_0, \ell_1\}$로 둔다. $a(x) = x$, $G = \{\ell_1\}$, $\pi(n) = n + 1$로 둔다. $z \in E^*$이면 $u(z) = z$, $s_1(z) = \ell_1$, $s_0(z) = \ell_0$이고, $z \in D^* - E^*$이면 $u(z) = \varepsilon$, $s_1(z) = s_0(z) = z$로 둔다. CL (6)에 의해 이들은 $\mathsf{FP}$의 원소이다. $z_0 = x$이고, $j \ge 1$이면 $z_j$는 $x \in B$일 때 $\ell_1$, 아니면 $\ell_0$이다. $\pi(|x|) \ge 1$이고 $|x| \le \pi(|x|)$이므로 이것은 $B$의 신탁 되풀이이다. 둘째 문장은 (ii)이다.

(vi) $B' = E^* - B$라 하고 $(a, s_0, s_1, u, G, \pi)$가 $R$의 $B$에 대한 신탁 되풀이라 하자. $s_1'(z) = s_0(z)$로 두고, $u(z) \in E^*$이면 $s_0'(z) = s_1(z)$, 아니면 $s_0'(z) = s_0(z)$로 둔다. $E^*$의 원소인 $F$ 위의 단어 전체는 PF (6)의 (iv), CL (6), PF (4)에 의해 $\mathsf{P}$에 속하므로 $s_0' \in \mathsf{FP}$이다. $u(z)$의 세 경우를 본다.

| $u(z)$ | $B$에 대한 값 | $B'$에 대한 값 |
|---|---|---|
| $B$에 속한다 | $s_1(z)$ | $s_0'(z) = s_1(z)$ |
| $E^* - B$에 속한다 | $s_0(z)$ | $s_1'(z) = s_0(z)$ |
| $E^*$에 속하지 않는다 | $s_0(z)$ | $s_0'(z) = s_0(z)$ |

따라서 $z_j$가 모두 같고 $(a, s_0', s_1', u, G, \pi)$는 $R$의 $B'$에 대한 신탁 되풀이이다. $B = E^* - B'$이므로 거꾸로도 성립하고, 모든 관계에서 $\mathsf{P}^{B'}$과 $\mathsf{P}^B$가 같으므로 $\mathsf{NP}^{B'} = \mathsf{NP}^B$이다.

**(7)** (i) $\nu$는 단사이다. $\nu(i)$가 짝수이면 $i \ge 0$이고 홀수이면 $i < 0$이며, 각각 $i$가 정해지기 때문이다. $\kappa(M, d)$에서 $0$ 앞마다 이어진 $1$의 개수가 $\nu(i_1), \dots, \nu(i_l)$이므로 정수의 열이 정해진다. 그 열을 앞에서부터 읽으면 $d$, $k$, $\Gamma$, $Q$, $q_0$, $q_+$, $q_-$, $q_?$, $q_{\mathrm{y}}$, $q_{\mathrm{n}}$이 차례로 정해지고, $\Gamma$와 $Q$와 $k$가 정해졌으므로 $(q, a)$를 늘어놓는 순서와 $\delta$의 값이 정해진다. $H = \{q_+, q_-\}$이다. 따라서 $\kappa$는 단사이다. $M_{\ast}$에서 멈춤 상태가 아닌 상태는 $1 = q_?$뿐이므로 $\delta$는 정의로 모두 정해진다. BA (7)에 의해 $\operatorname{word}$는 $\{j : j \ge 1\}$에서 $\{0, 1\}^*$로 가는 전단사이므로, 쌍 $(M, d)$마다 $\operatorname{word}(j) = \kappa(M, d)$인 $j$가 있고 그때 $(M_j, d_j) = (M, d)$이다.

(ii) $L \in \mathsf{P}^B$라 하자. (6)의 (i)에 의해 $A$ 위의 언어 $L$을 다항식으로 유계인 시간 안에 $M^B$가 결정하는 $M$이 있고, TS (2)의 (iv)에 의해 그 시간은 어떤 $C, d \ge 1$에 대하여 $Cn^d + C$ 이하이다. $d$에 대한 귀납법으로 $n^d + 1 \le (n + 2)^d$이다. $d = 1$이면 $n + 1 \le n + 2$이고, $d$에서 성립하면 $(n + 2)^{d+1} \ge (n + 2)(n^d + 1) \ge n^{d+1} + 1$이다. 또 $C$에 대한 귀납법으로 $C \le 2^C \le (n + 2)^C$이다. 따라서
$$
\begin{aligned}
Cn^d + C &= C(n^d + 1) \\
&\le (n + 2)^{C + d}
\end{aligned}
$$
이다. (i)에 의해 $(M, C + d) = (M_j, d_j)$인 $j$가 있다. 거꾸로 $(n + 2)^{d_j}$은 다항식으로 유계이므로 오른쪽이면 $L \in \mathsf{P}^B$이다.
:::

## 예시와 반례

:::example[베껴 적고 묻는 기계]
$k = 2$, $\Gamma = \{\square, {\blacktriangleright}, 0, 1\}$, $Q = \{1, 2, 3, 4\}$, $q_0 = 1$, $q_+ = 2$, $q_- = 3$이고, $q_? = 4$, $q_{\mathrm{y}} = 2$, $q_{\mathrm{n}} = 3$인 신탁 튜링 기계 $M$을 생각합니다. 상태 $1$의 줄은 다음과 같습니다.

| 읽는 글자 | 다음 상태 | 쓰는 글자 | 움직임 |
|---|---|---|---|
| $({\blacktriangleright}, {\blacktriangleright})$ | $1$ | $({\blacktriangleright}, {\blacktriangleright})$ | $(1, 1)$ |
| $(b, \square)$, $b = 0, 1$ | $1$ | $(b, b)$ | $(1, 1)$ |
| $(\square, \square)$ | $4$ | $(\square, \square)$ | $(0, 0)$ |
| 나머지 | $3$ | 그대로 | $(0, 0)$ |

입력 $x \in \{0, 1\}^*$의 길이가 $n$이면, 왼쪽 끝에서 한 걸음, 베끼는 데 $n$걸음, 빈칸을 보고 한 걸음, 묻는 데 한 걸음을 써서 $n + 3$걸음에 멈춥니다. 묻는 단어는 $x$입니다. 그러므로 $B \subseteq \{0, 1\}^*$가 무엇이든 $M^B$는 $B$를 $n + 3$ 시간 안에 결정합니다. $B$가 아무리 어려워도 걸음 수는 같습니다.

두 신탁 $\emptyset$과 $\{111\}$을 견주어 봅시다. 입력 $01$에서는 $01$만 묻고 두 신탁이 모두 "아니오"라고 하므로 계산이 처음부터 끝까지 같습니다. 입력 $111$에서는 마지막 걸음에서 갈라집니다.
:::

:::example[두 번 묻는 되풀이]
$B \subseteq \{0, 1\}^*$일 때 $L = \{x \in \{0, 1\}^* : x0 \in B \text{ 또는 } x1 \in B\}$는 $\mathsf{P}^B$에 속합니다. 신탁 되풀이를 적어 봅시다. 글자 $\#$, $\mathtt{+}$, $\mathtt{-}$는 차례로 정수 $2$, $5$, $6$입니다. $D = \{0, 1, \#, \mathtt{+}, \mathtt{-}\}$, $a(x) = x\#$이고, $x \in \{0, 1\}^*$에서 다음과 같습니다.

| $z$ | $u(z)$ | $s_1(z)$ | $s_0(z)$ |
|---|---|---|---|
| $x\#$ | $x0$ | $\mathtt{+}$ | $x\#\#$ |
| $x\#\#$ | $x1$ | $\mathtt{+}$ | $\mathtt{-}$ |
| 나머지 | $\varepsilon$ | $z$ | $z$ |

$G = \{\mathtt{+}\}$이고 $\pi(n) = 2n + 2$입니다. $B = \{11\}$이고 $x = 1$이면 $10$을 묻고 "아니오"를 들은 다음 $11$을 묻고 "예"를 듣습니다. $z_j$는 $1\#$, $1\#\#$, $\mathtt{+}$, $\mathtt{+}, \dots$이고, $1 \in L$입니다. $x = \varepsilon$이면 $\#$, $\#\#$, $\mathtt{-}, \dots$이고, $\varepsilon \notin L$입니다. 둘째로 묻는 단어를 정하기 전에 첫째 답을 들었다는 점을 눈여겨보세요. 신탁 기계는 앞의 답을 보고 다음에 물을 것을 정할 수 있습니다.
:::

:::example[신탁 테이프에 구멍이 있을 때]
신탁 테이프의 칸 $1$부터 $1, 0, \square, 1$이 적혀 있고 나머지가 빈칸이면 묻는 단어는 $10$입니다. 칸 $4$의 $1$은 답에 아무 영향도 주지 않습니다. $B \subseteq \{0, 1\}^*$이고 칸 $1$부터 $1, \#$이 적혀 있으면 묻는 단어는 $1\#$이고, 이 단어는 $B$에 속하지 않으므로 답은 "아니오"입니다. 칸 $1$이 빈칸이면 $\varepsilon$을 묻습니다.
:::

:::counterexample[P 에 속하지 않는 신탁]
$B \in \mathsf{P}$라는 조건이 없으면 $\mathsf{P}^B = \mathsf{P}$가 깨질 수 있습니다. [[time-hierarchy-theorem|시간 위계 정리]]의 (3)에서 $S(n) = 2^n$의 대각 언어를 $B$라 하면 $B \notin \mathsf{P}$입니다. 그런데 (6)의 (v)에 의해 $B \in \mathsf{P}^B$이므로 $\mathsf{P}^B \ne \mathsf{P}$입니다. 같은 까닭으로, $\mathsf{P}$에 속하지 않는 언어는 모두 신탁으로 쓰면 다항 시간에 풀리는 언어를 늘립니다.
:::

:::counterexample[입력이 신탁 테이프에 있으면]
결정한다는 정의에서 $k \ge r + 1$로 한 것은 입력이 신탁 테이프에 놓이지 않게 하려는 것입니다. 테이프가 $2$개인 기계에 입력을 두 개 주어 둘째 입력 $x_2 = 1^{100}$이 신탁 테이프에 놓였다고 합시다. 처음 상태가 $q_?$이면 시각 $0$에 벌써 길이 $100$인 단어를 묻습니다. (2)의 "시각 $s$에 묻는 단어의 길이는 $s$ 이하"가 성립하지 않습니다.
:::

## 확인 질문

:::check[언어 B 가 언어 B′ 의 부분집합이면 신탁 B 로 풀 수 있는 것은 신탁 B′ 으로도 풀 수 있을까요?]
그렇지 않을 수 있습니다. 앞의 반례의 $B \subseteq \{0, 1\}^*$와 $B' = \{0, 1\}^*$를 생각합시다. $B \subseteq B'$이지만 $B' \in \mathsf{P}$이므로 $\mathsf{P}^{B'} = \mathsf{P}$이고, $B \in \mathsf{P}^B$이지만 $B \notin \mathsf{P}^{B'}$입니다. 신탁이 주는 도움은 $B$가 얼마나 큰지가 아니라 "예"와 "아니오"가 어떻게 갈리는지에서 나옵니다.
:::

:::check[길이가 10인 입력에서 101걸음 안에 멈추는 신탁 기계가 길이 10인 0과 1의 단어를 모두 물어볼 수 있을까요?]
없습니다. 그런 단어는 $2^{10} = 1024$개인데, (2)에 의해 $101$걸음 동안 묻는 단어는 $101$개 이하입니다. 묻지 않은 단어가 적어도 $923$개 있습니다. (3)에 의해, 그 가운데 하나를 신탁에 넣거나 빼도 이 입력에서의 계산은 그대로입니다.
:::

:::check[한 언어로 환원된다는 것과 그 언어를 신탁으로 써서 푼다는 것은 무엇이 다를까요?]
$L \le_{\mathrm{p}} B$이면 한 번 묻고 들은 답을 그대로 답으로 삼습니다. 신탁 기계는 여러 번 물을 수 있고 답을 뒤집을 수도 있습니다. 예를 들어 $E^* - B$는 (6)의 (ii)와 (v)에 의해 언제나 $\mathsf{P}^B$에 속합니다. 그러나 $E^* - B \le_{\mathrm{p}} B$는 $B = \emptyset$이면 성립하지 않습니다. $E^*$는 $\emptyset$으로 환원되지 않기 때문입니다([[polynomial-time-reduction|다항 시간 환원]]의 (5)의 (i)).
:::
